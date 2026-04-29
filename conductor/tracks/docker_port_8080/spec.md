# Specification: Update Docker port to 8080

## Overview
Change the internal port the application listens on within the Docker container from 80 to 8080.

## Functional Requirements
- Update `nginx.conf` to listen on port 8080.
- Update `Dockerfile` to EXPOSE port 8080.
- Update `README.md` to reflect the new port mapping instructions.
