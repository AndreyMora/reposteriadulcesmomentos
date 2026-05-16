const app = require("./app");
const env = require("./config/env");
const { sequelize } = require("./database/models");

async function startServer() {
	try {
		if (env.nodeEnv !== "test") {
			await sequelize.authenticate();
			console.log("Conexión correcta a la base de datos.");
		}

		app.listen(env.port, () => {
			console.log(`API running on port ${env.port}`);
		});
	} catch (error) {
		console.error("Failed to start server:", error.message);
		process.exit(1);
	}
}

if (require.main === module) {
	startServer();
}

module.exports = startServer;
