"use client";

import { useEffect, useState } from "react";

type Post = {
  id: number;
  text: string;
  createdAt: number;
};

const ONE_DAY = 24 * 60 * 60 * 1000;

export default function One() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [text, setText] = useState("");
  const [canPost, setCanPost] = useState(true);

  // โหลดโพสต์ + เช็กวันละ 1 ประโยค + ลบโพสต์เก่า
  useEffect(() => {
    const savedPosts = localStorage.getItem("one-posts");
    const lastPostDate = localStorage.getItem("one-last-post");
    const now = Date.now();

    if (savedPosts) {
      const parsed: Post[] = JSON.parse(savedPosts);

      // ลบโพสต์ที่เกิน 24 ชม
      const filtered = parsed.filter(
        (p) => now - p.createdAt < ONE_DAY
      );

      setPosts(filtered);
      localStorage.setItem("one-posts", JSON.stringify(filtered));
    }

    // เช็กวันละ 1 ประโยค
    if (lastPostDate) {
      const last = Number(lastPostDate);
      if (now - last < ONE_DAY) {
        setCanPost(false);
      }
    }
  }, []);

  // บันทึกโพสต์ทุกครั้งที่เปลี่ยน
  useEffect(() => {
    localStorage.setItem("one-posts", JSON.stringify(posts));
  }, [posts]);

  const addPost = () => {
    if (!text.trim() || text.length > 50 || !canPost) return;

    const now = Date.now();

    const newPost: Post = {
      id: now,
      text,
      createdAt: now,
    };

    setPosts([newPost, ...posts]);
    setText("");
    setCanPost(false);
    localStorage.setItem("one-last-post", String(now));
  };

  return (
    <div className="min-h-screen bg-neutral-900 text-white flex justify-center">
      <div className="w-full max-w-md">
        <h1 className="text-center text-3xl font-bold p-4">ONE</h1>

        <div className="p-4">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            maxLength={50}
            placeholder={
              canPost
                ? "หนึ่งประโยคของคุณ"
                : "วันนี้คุณโพสต์ไปแล้ว"
            }
            disabled={!canPost}
            className="w-full bg-neutral-800 p-3 rounded resize-none disabled:opacity-50"
          />

          <div className="flex justify-between mt-2 text-sm text-neutral-400">
            <span>{text.length}/50</span>
            <button
              onClick={addPost}
              disabled={!canPost}
              className="bg-white text-black px-4 py-1 rounded disabled:opacity-50"
            >
              โพสต์
            </button>
          </div>
        </div>

        <div>
          {posts.map((p) => (
            <div
              key={p.id}
              className="p-4 border-t border-neutral-800 text-lg"
            >
              {p.text}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
