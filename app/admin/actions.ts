"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { compare } from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { createSession, deleteSession } from "@/lib/auth";
import { slugify } from "@/lib/utils";

export type FormState = { error?: string };

export async function loginAction(
  _prev: FormState,
  formData: FormData
): Promise<FormState> {
  const username = String(formData.get("username") || "").trim();
  const password = String(formData.get("password") || "");

  if (!username || !password) return { error: "请输入账号和密码" };

  const admin = await prisma.admin.findUnique({ where: { username } });
  if (!admin || !(await compare(password, admin.passwordHash))) {
    return { error: "账号或密码错误" };
  }

  await createSession(username);
  redirect("/admin");
}

export async function logoutAction() {
  await deleteSession();
  redirect("/admin/login");
}

function refresh() {
  revalidatePath("/");
  revalidatePath("/about");
  revalidatePath("/admin");
  revalidatePath("/admin/posts");
}

export async function createPostAction(
  _prev: FormState,
  formData: FormData
): Promise<FormState> {
  const title = String(formData.get("title") || "").trim();
  const summary = String(formData.get("summary") || "").trim();
  const content = String(formData.get("content") || "").trim();
  const status = formData.get("status") === "draft" ? "draft" : "published";
  let slug = String(formData.get("slug") || "").trim() || slugify(title);

  if (!title) return { error: "标题不能为空" };
  if (!content) return { error: "正文不能为空" };

  const existing = await prisma.post.findUnique({ where: { slug } });
  if (existing) slug = `${slug}-${Date.now()}`;

  const admin = await prisma.admin.findFirst({ orderBy: { id: "asc" } });
  if (!admin) return { error: "未找到管理员账号，请先执行数据初始化" };

  await prisma.post.create({
    data: {
      title,
      slug,
      summary,
      content,
      status,
      authorId: admin.id,
      publishedAt: status === "published" ? new Date() : null,
    },
  });

  refresh();
  redirect("/admin/posts");
}

export async function updatePostAction(
  id: number,
  _prev: FormState,
  formData: FormData
): Promise<FormState> {
  const title = String(formData.get("title") || "").trim();
  const summary = String(formData.get("summary") || "").trim();
  const content = String(formData.get("content") || "").trim();
  const status = formData.get("status") === "draft" ? "draft" : "published";
  let slug = String(formData.get("slug") || "").trim() || slugify(title);

  if (!title) return { error: "标题不能为空" };
  if (!content) return { error: "正文不能为空" };

  const duplicated = await prisma.post.findUnique({ where: { slug } });
  if (duplicated && duplicated.id !== id) slug = `${slug}-${Date.now()}`;

  const post = await prisma.post.findUnique({ where: { id } });
  if (!post) return { error: "文章不存在" };

  await prisma.post.update({
    where: { id },
    data: {
      title,
      slug,
      summary,
      content,
      status,
      publishedAt:
        status === "published"
          ? (post.publishedAt ?? new Date())
          : null,
    },
  });

  refresh();
  redirect("/admin/posts");
}

export async function deletePostAction(id: number) {
  await prisma.post.delete({ where: { id } });
  refresh();
}

export async function updateAboutAction(
  _prev: FormState,
  formData: FormData
): Promise<FormState> {
  const value = String(formData.get("about") || "").trim();
  if (!value) return { error: "关于我内容不能为空" };

  await prisma.setting.upsert({
    where: { key: "about" },
    update: { value },
    create: { key: "about", value },
  });

  revalidatePath("/about");
  redirect("/admin/settings?saved=1");
}
