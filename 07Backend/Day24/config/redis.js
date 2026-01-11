const redis = require("redis");
const redisclient = createClient({
  username: "default",
  password: "E3odRyDdIoUTPTMXmMqR2xEA1HDMwG1c",
  socket: {
    host: "redis-19226.crce182.ap-south-1-1.ec2.redns.redis-cloud.com",
    port: 19226,
  },
});
const connectReddis = async () => {
  await redisclient.connect();
  console.log("connected to redis");
};

module.exports = redisclient;
