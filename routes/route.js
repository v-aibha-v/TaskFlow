const express = require("express");
const router = express.Router();

const { put } = require("../controllers/put");
const { get, getId } = require("../controllers/get");
const { update } = require("../controllers/update");
const { del } = require("../controllers/del");

router.post("/put", put);

router.get("/get", get);
router.get("/get/:id", getId);

router.put("/put/:id", update);

router.delete("/del/:id", del);

module.exports = router;