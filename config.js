# USEK_RewardSystem_Backend

Run npm install

Create a db in mysql (i named it rewards, you can name it as u wish)

Create a .env file containing the following info:
export PORT=3000 //or ur port
export DB_PASSWORD='ur db password'
export DB_NAME='rewards' //the db name
export DB_HOST='localhost'
export DB_PORT=3306
export DB_USER='root'

Run the following command: npx sequelize-cli db:migrate
you should now see 5 tables in the db

To run the project : npm run devStart

Rq: Whenever theres a new migration file, run npx sequelize-cli db:migrate

//CREATE SponsorsLogo file for image storing
