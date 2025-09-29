import { S3Client } from "@aws-sdk/client-s3";

const s3ClientData = (): S3Client => {
  const accessKeyId = process.env.S3_ACCESS_KEY;
  const secretAccessKey = process.env.S3_SECRET_ACCESS_KEY;
  const bucketRegion = process.env.S3_BUCKET_REGION;
  const endpoint = process.env.S3_ENDPOINT;
  if (!accessKeyId || !secretAccessKey || !bucketRegion || !endpoint) {
    throw new Error("NOT_FOUND");
  }

  const client = new S3Client({
    region: bucketRegion,
    credentials: { accessKeyId, secretAccessKey },
    endpoint: endpoint,
    forcePathStyle: true,
  });

  return client;
};

export default s3ClientData;
