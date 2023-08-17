npm ci
npm run build
# zip -r "./deployment/$(date +%Y-%m-%d-%H-%M-%S).zip" . -x deployment/**\* gen.sh
(cd build && zip -r "../deployment/$(date +%Y-%m-%d-%H-%M-%S).zip" .)
