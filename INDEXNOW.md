# IndexNow for Veragya
# Submit new/updated URLs to Bing (and Yandex) instantly.
# Endpoint: https://api.indexnow.org/indexnow
# Body (POST, JSON):
# {
#   "host": "veragya.com",
#   "key": "2f8a9c1d4e6b7a0c",
#   "keyLocation": "https://veragya.com/2f8a9c1d4e6b7a0c.txt",
#   "urlList": [
#     "https://veragya.com/",
#     "https://veragya.com/services/clo-3d-design-rendering"
#   ]
# }
# The key file lives at /public/2f8a9c1d4e6b7a0c.txt so Bing can verify ownership.
