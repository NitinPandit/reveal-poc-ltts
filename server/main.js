require('./env-loader');
var express = require('express');
var cors = require('cors');
var reveal = require('reveal-sdk-node');
var multer = require('multer');
var path = require('path');
var fs = require('fs');

const app = express();

app.use(cors()); // DEVELOPMENT only! In production, configure appropriately.

const settings = {
	port: process.env.LTTS_REVEAL_SERVER_PORT,
	license: process.env.LTTS_REVEAL_SERVER_LICENSE_KEY,
	db: {
		user: process.env.POSTGRES_USER,
		password: process.env.POSTGRES_PASSWORD,
		database: process.env.POSTGRES_DB,
		host: process.env.POSTGRES_HOST,
		port: process.env.POSTGRES_PORT
	}
};




// Endpoint to get the list of dashboards
// This endpoint reads the 'dashboards' directory and returns the names of the files without extensions.
app.get('/api/dashboards', (req, res) => {
    const dashboardsPath = path.join(__dirname, 'dashboards');

    fs.readdir(dashboardsPath, (err, files) => {
        if (err) {
            console.error('Error reading dashboards folder:', err);
            return res.status(500).json({ error: 'Unable to read dashboards folder' });
        }

        // Remove extensions and return just names
        const fileNames = files
            .filter(file => fs.lstatSync(path.join(dashboardsPath, file)).isFile()) // only files
            .map(file => path.parse(file).name);

        res.json(fileNames);
    });
});

// Data source authentication provider
// This function provides credentials for different types of data sources.
// Adjust the logic to fetch real credentials as needed.
const authenticationProvider = async (userContext, dataSource) => {
	if (dataSource instanceof reveal.RVPostgresDataSource) {
		return new reveal.RVUsernamePasswordDataSourceCredential(settings.db.user, settings.db.password);
	} 
	return null;
}


const dataSourceItemProvider = async (userContext, dataSourceItem) => {
    if (dataSourceItem instanceof reveal.RVPostgresDataSourceItem) {

        //update underlying data source
        dataSourceProvider(userContext, dataSourceItem.dataSource);

    return dataSourceItem;
}
}

const dataSourceProvider = async (userContext, dataSource) => {
    if (dataSource instanceof reveal.RVPostgresDataSource) {
        dataSource.host = settings.db.host;
        dataSource.database = settings.db.database;
        dataSource.schema = "public";
    }
    return dataSource;
}


const revealOptions = {
	dataSourceItemProvider: dataSourceItemProvider,
	dataSourceProvider: dataSourceProvider,
	authenticationProvider: authenticationProvider,
	localFileStoragePath: "data", // path to store local files
	license: settings.license,
}
app.use('/reveal', reveal(revealOptions));

app.listen(settings.port, () => {
	console.log(`LTTS Reveal server accepting http requests on port ${settings.port}`);
});