output "s3_website_url" {
  value       = aws_s3_bucket_website_configuration.website_config.website_endpoint
  description = "The direct endpoint URL of the S3 Static Website"
}

output "cloudfront_domain" {
  value       = aws_cloudfront_distribution.s3_distribution.domain_name
  description = "The CloudFront CDN domain name serving the web application"
}
