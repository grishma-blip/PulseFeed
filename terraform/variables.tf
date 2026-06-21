variable "aws_region" {
  type        = string
  default     = "us-east-1"
  description = "Target AWS deployment region"
}

variable "bucket_name" {
  type        = string
  default     = "investerr-prod-analytics-bucket-devops"
  description = "Unique global name of the S3 website bucket"
}
