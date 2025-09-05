# 1. Why Docker ??
- **Consistency Across Environments**: `Works on my machine` problem is solved—same setup everywhere (dev, test, prod).
    
- **Lightweight & Fast**: Containers share the host OS, making them faster and more efficient than virtual machines.
  
- **Easy App Deployment**: Package your app with dependencies in a single image and run it anywhere.  
  
- **Scalability & Microservices**: Run multiple services (e.g., frontend, backend, database) in isolated containers.

<img src="./basic-concepts/img/why-docker.png" alt="Why docker?">

- **Simplifies Dependency Management**: No need to install dependencies manually—everything is inside the container.
    
- **Version Control for Apps**: Use Docker images to roll back to previous versions easily.  
  
- **Works with CI/CD Pipelines**: Automates testing, builds, and deployments in DevOps workflows. 
  
- **Portability**: Run the same container on a local machine, cloud, or a different OS without modifications.  


## 2. Docker Images & Containers

- **Docker Images:**  
  - Read-only templates that package your application’s code, libraries, dependencies, and runtime.
  - Built using instructions in a Dockerfile (each instruction creates a new image layer).
  - Stored in registries like Docker Hub for easy sharing and reuse.

- **Docker Containers:**  
  - Runtime instances of Docker images.
  - Provide process isolation using OS-level virtualization.
  - Are lightweight and start quickly because they share the host’s kernel.
  - Have ephemeral storage unless you use volumes to persist data.

<img src="./basic-concepts/img/container_vs_images.png" alt="container vs images">

## 3. Installation of Docker CLI & Desktop

- **Docker Desktop (Windows & macOS):**  
  - A bundled application that includes the Docker CLI, Docker Engine, and a GUI.
  - Installation typically involves downloading an installer (a `.exe` for Windows or a `.dmg` for Mac), dragging the icon to the Applications folder (macOS) or running the installer (Windows), and following setup instructions.
  - Provides an integrated experience (e.g., Docker Dashboard) to manage containers, images, and settings.
  - Download it from here: 
      - For Windows: https://docs.docker.com/desktop/setup/install/windows-install/
      - For Mac OS: https://docs.docker.com/desktop/setup/install/mac-install/

- **Docker on Linux:**  
  - Install using your package manager (e.g., `apt` on Ubuntu/Debian based distros or `yum` on CentOS).
  - Involves adding Docker’s official repository and installing the `docker-ce` (Community Edition) package.
  - Managed via systemd (commands such as `systemctl start docker`).
  - Download it from here: https://docs.docker.com/desktop/setup/install/linux/


## 4. Important Docker Commands

### **Images**
```docker
# List all local images
docker images  

# Delete an image
docker rmi <image_name>  

# Remove unused images
docker image prune  

# Build an image from a Dockerfile
docker build -t <image_name>:<version> .  # Version is optional

# Build without cache
docker build -t <image_name>:<version> . --no-cache  
```

### **Containers**
```docker
# List all containers (running & stopped)
docker ps -a  

# List only running containers
docker ps  

# Create & run a new container
docker run <image_name>  
# If image not available locally, it will be pulled from DockerHub

# Run a container in the background (detached mode)
docker run -d <image_name>  

# Run container with a custom name
docker run --name <container_name> <image_name>  

# Port binding (host:container)
docker run -p <host_port>:<container_port> <image_name>  

# Set environment variables inside a container
docker run -e <VAR_NAME>=<VAR_VALUE> <image_name>

# Or give an .env file like this
docker run --env-file .env <image_name>  

# Start/Stop an existing container
docker start <container_name>  
docker stop <container_name>  

# Inspect container details
docker inspect <container_name>  

# Delete a container
docker rm <container_name>  
```

### **Troubleshooting**
```docker
# Fetch logs of a container
docker logs <container_name>  

# Open shell inside a running container
docker exec -it <container_name> /bin/bash  
docker exec -it <container_name> sh  
```

### **Docker Hub**
```docker
# Pull an image from DockerHub
docker pull <image_name>  

# Push an image to DockerHub
docker push <username>/<image_name>  

# Login to DockerHub
docker login -u <username>  
docker logout  # Logout from DockerHub

# Search for an image on DockerHub
docker search <image_name>  
```

### **Volumes**
```docker
# List all volumes
docker volume ls  

# Create a named volume
docker volume create <volume_name>  

# Delete a named volume
docker volume rm <volume_name>  

# Mount a named volume with a container
docker run --volume <volume_name>:<mount_path>  

# Mount an anonymous volume
docker run --volume <mount_path>  

# Create a bind mount (host to container)
docker run --volume <host_path>:<container_path>  

# Remove unused local volumes
docker volume prune  
```

### **Networking**
```docker
# List all networks
docker network ls  

# Create a custom network
docker network create <network_name>  

# Remove a network
docker network rm <network_name>  

# Remove all unused networks
docker network prune  
```


## 5. Docker vs. Virtual Machines (VMs)

- **Architecture & Resource Utilization:**
  - **Containers:** Share the host OS kernel; are lightweight and have lower overhead.
  - **VMs:** Run separate guest operating systems on virtualized hardware; use more memory and CPU.

- **Performance:**
  - Containers start almost instantly.
  - VMs have longer boot times due to full OS initialization.

- **Isolation:**
  - VMs provide stronger isolation at the hardware level.
  - Containers provide process-level isolation which is usually sufficient for many applications.

- **Portability:**
  - Containers are easier to move between environments because of their smaller size and shared kernel model.
  - VMs are larger and can be less flexible in cloud-native deployments.

<img src="./basic-concepts/img/Docker-vs-VM.png" alt="Docker vs VM">

## 6. Port Mapping & Setting Environment Variables

- **Port Mapping:**  
  - Uses the `-p` (or `--publish`) flag with `docker run` to map a container’s internal port to a host port.  
    - Example: `docker run -p 8080:80 nginx` maps host port 8080 to container port 80.
  - Essential for exposing containerized services to the host or external network.

- **Setting Environment Variables:**  
  - Use the `-e` flag with `docker run` to pass environment variables.  
    - Example: `docker run -e NODE_ENV=production my-node-app`
  - Environment variables can also be defined in a Dockerfile using `ENV` or in docker-compose files.


## 7. Troubleshooting Containers

- **View Logs:**  
  - Use `docker logs <container>` to check error messages or process output.
  
- **Inspect Container Details:**  
  - `docker inspect <container>` gives a JSON output with configuration and runtime details.
  
- **Access the Container Shell:**  
  - `docker exec -it <container> sh` or `bash` to get an interactive shell for further debugging.
  
- **Check Container Status:**  
  - `docker ps -a` helps determine if containers have exited or are restarting.
  
- **Review Resource Limits:**  
  - Ensure that CPU, memory, or storage constraints aren’t causing the container to fail.
  
- **Network Troubleshooting:**  
  - Verify network configurations using `docker network inspect <network>`.


## 8. Using Containers to Build a Node Application

- **Development Workflow:**  
  - Use Docker to ensure the same Node.js environment is used across development, testing, and production.
  - Run `npm install` and build steps within a container to avoid local environment issues.
  
- **Benefits:**  
  - Eliminates “works on my machine” problems.
  - Simplifies dependency management by encapsulating Node.js version and packages within an image.


## 9. Dockerization of a Node.js Application (Dockerfile)

- **Sample Dockerfile for a Node.js App:**

  ```dockerfile
  # Use an official Node.js runtime as the base image
  FROM node:14-alpine

  # Set the working directory in the container
  WORKDIR /usr/src/app

  # Copy package.json (and package-lock.json if available)
  COPY package.json ./

  # Install dependencies
  RUN npm install

  # Copy the rest of the application code
  COPY . .

  # Expose the port the app runs on
  EXPOSE 3000

  # Define the command to run the application
  CMD ["npm", "start"]
  ```

- **Explanation:**
  - **FROM:** Specifies the base image.
  - **WORKDIR:** Sets the working directory.
  - **COPY:** Transfers files from your host to the container.
  - **RUN:** Executes commands (e.g., installs dependencies).
  - **EXPOSE:** Documents the container’s port.
  - **CMD:** Specifies the default command to run.


## 10. Docker Compose

Docker Compose simplifies multi-container application deployment using a YAML configuration file.

### a. Services
- **Definition:**  
  - Each service represents a container (or a group of identical containers).
  - Defined under the `services:` key in a `docker-compose.yml` file.
- **Example:**

  ```yaml
  version: "3.8"
  services:
    web:
      image: my-node-app
      ports:
        - "3000:3000"
    redis:
      image: redis:alpine
  ```

### b. Port Mapping
- **Syntax:**  
  - Under a service, use the `ports:` key.
  - Format `"hostPort:containerPort"` (e.g., `"3000:3000"`).

### c. Environment Variables
- **Defining Variables:**  
  - Use the `environment:` key to pass environment variables.
  - Example:

    ```yaml
    services:
      web:
        image: my-node-app
        environment:
          - NODE_ENV=production
          - API_KEY=abcdef12345
    ```

- **Alternative:**  
  - Use an environment file with `env_file:`.

### d. Volumes
- **Data Persistence:**  
  - Use the `volumes:` key to mount host directories or named volumes.
  - Example:

    ```yaml
    services:
      db:
        image: postgres
        volumes:
          - db-data:/var/lib/postgresql/data

    volumes:
      db-data:
    ```



## 11. Publishing to DockerHub

- **Tagging and Pushing:**
  - **Tag your image:**  
    - `docker tag my-node-app myusername/my-node-app:latest`
  - **Login:**  
    - `docker login` to authenticate.
  - **Push the image:**  
    - `docker push myusername/my-node-app:latest`
- **Benefits:**  
  - Makes your image available to others.
  - Facilitates continuous deployment pipelines.


## 12. Layering in Docker Images

- **Image Layers:**  
  - Each instruction in a Dockerfile creates a new layer.
  - Layers are cached and reused, which speeds up builds.
  - Changing an early layer (e.g., `FROM` or `COPY package.json`) invalidates subsequent layers.
- **Best Practices:**  
  - Order instructions to maximize caching (e.g., copy and install dependencies first, then add source code).
  - Minimize the number of layers for efficiency.


## 13. Volume Mounting

- **Types of Mounts:**
  - **Named Volumes:**  
    - Managed by Docker and stored in Docker’s volume directory.
    - Created using `docker volume create` or defined in docker-compose.
  - **Bind Mounts:**  
    - Mount a file or directory from the host into the container.
    - Specified with the `-v` flag (e.g., `docker run -v /host/path:/container/path`).
- **Usage:**  
  - Use volumes for persistent data (e.g., databases) to ensure data survives container restarts or removals.
  - Bind mounts are useful for development where live changes are needed.


## 14. Docker Networking

### a. Default & Custom Networks
- **Default Bridge Network:**  
  - Created automatically when Docker is installed.
  - Provides basic container-to-container communication, but with limited DNS resolution.
- **Custom Networks:**  
  - Created using `docker network create <network-name>`.
  - Allow for more flexible configurations, including automatic DNS resolution by container name.
  - Enable isolation and segmentation of services.

### b. Using Custom Networks for Multi-Container Apps
- **Benefits:**  
  - Containers on the same custom network can easily communicate using service names.
  - Useful for microservices architecture where multiple containers form a complete application.
- **Example (docker-compose):**

  ```yaml
  version: "3.8"
  services:
    app:
      image: my-node-app
      networks:
        - app-network
    db:
      image: postgres
      networks:
        - app-network

  networks:
    app-network:
  ```

### c. Network Drivers: Bridge, Host, Null
- **Bridge Driver:**
  - The default network driver for containers.
  - Provides network isolation with port mapping needed to expose container services.
- **Host Driver:**
  - Removes network isolation between the container and the Docker host.
  - The container shares the host’s network stack.
  - Use with caution, typically when performance is critical or specific network configurations are needed.
- **None (Null) Driver:**
  - Disables all networking for the container.
  - Useful for security or when a container does not need any network connectivity.