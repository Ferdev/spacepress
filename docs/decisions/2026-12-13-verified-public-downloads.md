# Verify public downloads before sending cache headers

An update client can keep a digest-addressed attachment for a year. If an origin returns the wrong bytes, a shared cache could retain that failure for every client. A streaming response cannot retract its headers after the first chunk.

SpacePress checks the expected byte count and SHA-256 before sending a public download. Local uploads use the same open file for verification and delivery. HTTPS and S3 objects stream into a bounded temporary file, then out to the client. The runtime owns the cache and attachment headers.

Passing each chunk directly to the client would reduce first-byte latency and disk use. We accept both costs on cache misses to keep invalid responses out of shared caches. Publishers can use direct links for larger artifacts or downloads their own CDN already serves.
