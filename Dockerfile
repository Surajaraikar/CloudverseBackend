FROM asia-southeast1-docker.pkg.dev/cloudverse-foundation/cloudverse/nodejs-update-security:node16150_u20 AS builder

# Create app directory
WORKDIR /app
ARG NODE_OPTIONS="--max-old-space-size=8192"
COPY . .

# Download aws
RUN curl "https://awscli.amazonaws.com/awscli-exe-linux-x86_64.zip" -o "awscliv2.zip"
RUN apt update && apt install unzip
RUN unzip awscliv2.zip

RUN npm ci
RUN npm run generate && npm run build

FROM asia-southeast1-docker.pkg.dev/cloudverse-foundation/cloudverse/nodejs-update-security:node16150_u20
WORKDIR /app

RUN mkdir ~/.aws
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package*.json ./
COPY --from=builder /app/prisma ./prisma
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/cloudinit.yaml ./
COPY --from=builder /app/aws ./aws
COPY --from=builder /app/yaml ./yaml


# Install gcloud
RUN echo "deb [signed-by=/usr/share/keyrings/cloud.google.gpg] https://packages.cloud.google.com/apt cloud-sdk main" | tee -a /etc/apt/sources.list.d/google-cloud-sdk.list
RUN curl https://packages.cloud.google.com/apt/doc/apt-key.gpg | apt-key --keyring /usr/share/keyrings/cloud.google.gpg add -
RUN apt update && apt-get install -y google-cloud-cli && apt-get install -y google-cloud-sdk-gke-gcloud-auth-plugin
# Install aws cli
RUN ./aws/install

CMD ["npm", "run", "start:prod"]

