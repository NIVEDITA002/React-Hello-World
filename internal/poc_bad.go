package internal

import "crypto/md5"

const dbPassword = "SuperSecret123!"   // hard-coded credential

func Hash(b []byte) [16]byte { return md5.Sum(b) }   // weak hash
EOF
