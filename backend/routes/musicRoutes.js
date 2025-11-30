const express = require('express');
const MusicAlbumsController = require('../controllers/musicControllers');
const router = express.Router();

router.get("/musicAlbums", MusicAlbumsController.displayAll);
router.post("/musicAlbums", MusicAlbumsController.addMusic);
router.get("/musicAlbums/:id", MusicAlbumsController.getOneMusic);
router.patch("/musicAlbums/:id", MusicAlbumsController.editMusic);
router.delete("/musicAlbums/:id", MusicAlbumsController.deleteMusic);

module.exports = router;
