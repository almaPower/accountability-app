Running Application

~`cd fitness-accountability`
build all services and api:
~ cd backend/user-service
./mvnw clean package -DskipTests
~ cd ../workout-service
./mvnw clean package -DskipTests
~ cd ../accountability-service
./mvnw clean package -DskipTests
check that Podman Compose is available
~ cd ../api-gateway
./mvnw clean package -DskipTests
~`podman compose version`
build and start application
~`podman compose up --build -d`
check the containers:
~`podman compose ps`
view logs:
~`podman compose logs -f`
