import { Router } from "express";
import Session from "../models/Session.js";
import { auth } from "../middlewares/auth.js";

const router = Router();

function validatePayload(payload) {
  const title = (payload.title || "").toString().trim();
  const json_file_url = (payload.json_file_url || "").toString().trim();
  const tags = Array.isArray(payload.tags) ? payload.tags : [];

  const hasMeaningful = title.length > 0 || json_file_url.length > 0 || tags.filter(t => !!(t || "").toString().trim()).length > 0;
  return { title, json_file_url, tags: tags.map(t => (t || "").toString().trim()).filter(Boolean), hasMeaningful };
}

router.get("/sessions", async (_req, res) => {
  try {
    const list = await Session.find({ status: "published" })
      .sort({ created_at: -1 })
      .lean();
    return res.json(list);
  } catch (e) {
    console.error(e);
    return res.status(500).json({ message: "Server error" });
  }
});

router.get("/my-sessions", auth, async (req, res) => {
  try {
    const list = await Session.find({ user_id: req.user.id }).sort({ updated_at: -1 }).lean();
    return res.json(list);
  } catch (e) {
    console.error(e);
    return res.status(500).json({ message: "Server error" });
  }
});

router.get("/my-sessions/:id", auth, async (req, res) => {
  try {
    const s = await Session.findOne({ _id: req.params.id, user_id: req.user.id }).lean();
    if (!s) return res.status(404).json({ message: "Not found" });
    return res.json(s);
  } catch (e) {
    console.error(e);
    return res.status(400).json({ message: "Invalid id" });
  }
});


router.post("/my-sessions/save-draft", auth, async (req, res) => {
  try {
    const { id } = req.body || {};
    const { title, json_file_url, tags, hasMeaningful } = validatePayload(req.body || {});

    if (!hasMeaningful) {
      return res.status(400).json({ message: "Nothing to save. Provide title, tags or JSON URL." });
    }

    let doc;
    if (id) {
      doc = await Session.findOneAndUpdate(
        { _id: id, user_id: req.user.id },
        { title, tags, json_file_url, status: "draft" },
        { new: true }
      );
      if (!doc) return res.status(404).json({ message: "Not found" });
    } else {
      doc = await Session.create({
        user_id: req.user.id,
        title,
        tags,
        json_file_url,
        status: "draft"
      });
    }
    return res.json(doc);
  } catch (e) {
    console.error(e);
    return res.status(500).json({ message: "Server error" });
  }
});


router.post("/my-sessions/publish", auth, async (req, res) => {
  try {
    const { id } = req.body || {};
    const { title, json_file_url, tags } = validatePayload(req.body || {});

    if (!title || title.length < 1) {
      return res.status(400).json({ message: "Title is required to publish." });
    }

    if (id) {
      const updated = await Session.findOneAndUpdate(
        { _id: id, user_id: req.user.id },
        { title, tags, json_file_url, status: "published" },
        { new: true }
      );
      if (!updated) return res.status(404).json({ message: "Not found" });
      return res.json(updated);
    } else {
      const created = await Session.create({
        user_id: req.user.id,
        title,
        tags,
        json_file_url,
        status: "published"
      });
      return res.status(201).json(created);
    }
  } catch (e) {
    console.error(e);
    return res.status(500).json({ message: "Server error" });
  }
});

export default router;
