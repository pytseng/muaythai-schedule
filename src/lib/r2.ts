import { GetObjectCommand, PutObjectCommand, S3Client } from "@aws-sdk/client-s3";

export interface MemberRecord {
  id: string;
  provider: "google";
  email: string;
  name: string;
  image: string | null;
  firstLoginAt: string;
  lastLoginAt: string;
  loginCount: number;
}

function requireEnv(name: string): string {
  const v = process.env[name];
  if (!v) throw new Error(`Missing required env var: ${name}`);
  return v;
}

let client: S3Client | null = null;

/** Cloudflare R2 is S3-compatible; talk to it with the AWS SDK pointed at the account endpoint. */
function getR2Client(): S3Client {
  if (client) return client;
  const accountId = requireEnv("R2_ACCOUNT_ID");
  client = new S3Client({
    region: "auto",
    endpoint: `https://${accountId}.r2.cloudflarestorage.com`,
    credentials: {
      accessKeyId: requireEnv("R2_ACCESS_KEY_ID"),
      secretAccessKey: requireEnv("R2_SECRET_ACCESS_KEY"),
    },
  });
  return client;
}

function memberKey(id: string): string {
  return `members/${id}.json`;
}

async function getMember(id: string): Promise<MemberRecord | null> {
  const bucket = requireEnv("R2_BUCKET_NAME");
  try {
    const res = await getR2Client().send(
      new GetObjectCommand({ Bucket: bucket, Key: memberKey(id) })
    );
    if (!res.Body) return null;
    const text = await res.Body.transformToString("utf-8");
    return JSON.parse(text) as MemberRecord;
  } catch (e) {
    const code = (e as { name?: string })?.name;
    if (code === "NoSuchKey" || code === "NotFound") return null;
    throw e;
  }
}

/** Upsert a member's profile in R2, keyed by their stable Google `sub` id. */
export async function upsertMember(profile: {
  id: string;
  email: string;
  name: string;
  image: string | null;
}): Promise<MemberRecord> {
  const bucket = requireEnv("R2_BUCKET_NAME");
  const now = new Date().toISOString();
  const existing = await getMember(profile.id);

  const record: MemberRecord = {
    id: profile.id,
    provider: "google",
    email: profile.email,
    name: profile.name,
    image: profile.image,
    firstLoginAt: existing?.firstLoginAt ?? now,
    lastLoginAt: now,
    loginCount: (existing?.loginCount ?? 0) + 1,
  };

  await getR2Client().send(
    new PutObjectCommand({
      Bucket: bucket,
      Key: memberKey(profile.id),
      Body: JSON.stringify(record, null, 2),
      ContentType: "application/json",
    })
  );

  return record;
}
