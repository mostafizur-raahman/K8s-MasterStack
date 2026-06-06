serverLocation := ./src/server.js
serverName := dokan-web
imageName := dokan_web
dockerUserName := mostafizurrahman24

.PHONY: run hard-run stop delete restart logs status list help


build:
	@docker build -t ${dockerUserName}/${imageName}:latest .
push: 
	@docker push ${dockerUserName}/${imageName}:latest
	
