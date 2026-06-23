# Cloud Provider Driver

Driver for interacting with public cloud providers.

# Requirements

Your system must meet the following requirements:

- [Node: nvm](https://github.com/nvm-sh/nvm), for installing Node 16: `nvm install 16.15`
- [Platform IAM](https://code.vng.vn/tse-cloudverse/platform-iam) is started:
  - Env variables: IAM_API_URI, CMP_ENDPOINT_GET_CURRENT_USER, PLATFORM_IAM_EVALUATE_URL

# Getting Started

- Clone the repository

```bash
git clone git@github.com:CloudVerse-Pte-Ltd/cloud-provider-driver.git
```

##1. Run Local

###Environment

For local environment, clone `.env.example` and name the new copy `.env` then adapt the variables to your needs.

```bash
.env
```

###Credential files
**> GCP**: `./gcp_credentials.json` file is required.

**> AWS**: `~/.aws/credentials` file is required. Note that `~/` is your home directory.

###Install packages

```bash
npm ci
```

###Setup prisma

```bash
# Apply schema from prisma schema file to db
npm run migrate:apply
# Seed initial data to db
npm run prisma:seed
```

###Start app

```bash
npm run start:dev
```

###Test

```bash
npm run start:__test__
```

## Production

- Installing packages with `npm install`
- Build production

```
npm run build
```

- Run production

```
npm run start:prod
```

##2. Run docker
###Build

```bash
docker-compose build
```

###Up

```bash
docker-compose up -d
```

###Build and Up

```bash
docker-compose up -d --build
```

##3. Contribution Guide

All the commit messages must be following the [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/) guide for semantic purposes! Otherwise your commits will be rejected automatically by commit hook!

#### <a name="commit-header"></a>Commit Message Header

```
<type>(<scope>): <short summary>
  │       │             │
  │       │             └─⫸ Summary in present tense. Not capitalized. No period at the end.
  │       │
  │       └─⫸ Commit Scope: Feature scopes
  │
  └─⫸ Commit Type: build|ci|docs|feat|fix|perf|refactor|test|chore
```

The `<type>` and `<summary>` fields are mandatory, the `(<scope>)` field is optional.

##### Type 

Must be one of the following:
feat|fix|hotfix|release|refactor

- **feat**: A new feature
- **fix**: A bug fix
- **hotfix**: A bug hotfix
- **refactor**: A code change that neither fixes a bug nor adds a feature
- 


##### Scope (Optional)


The scope should be the name of the feature's scope that you're developing, it is OPTIONAL so feel free to skip it if you want to be more generic. 
