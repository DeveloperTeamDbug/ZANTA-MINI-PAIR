const mega = require("megajs");

const upload = (data, name) => {
  return new Promise((resolve, reject) => {
    const storage = new mega.Storage({
      email: process.env.MEGA_EMAIL,
      password: process.env.MEGA_PASSWORD,
    });

    storage.on("ready", () => {
      const uploadStream = storage.upload({ name, allowUploadBuffering: true });
      uploadStream.on("complete", (file) => {
        file.link((err, url) => {
          if (err) reject(err);
          else {
            storage.close();
            resolve(url);
          }
        });
      });
      uploadStream.on("error", (err) => reject(err));
      data.pipe(uploadStream);
    });

    storage.on("error", (err) => reject(err));
  });
};

module.exports = { upload };
