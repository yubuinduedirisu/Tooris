export type Post = { id: string; authorId: string; schoolCode?: string; text: string; likes: string[]; createdAt: string };
export type Comment = { id: string; postId: string; authorId: string; text: string; createdAt: string };
export function createPost(authorId: string, text: string, schoolCode?: string): Post {
  return { id: "POST-"+Date.now(), authorId, schoolCode, text, likes: [], createdAt: new Date().toISOString() };
}
export function createComment(postId: string, authorId: string, text: string): Comment {
  return { id: "CMT-"+Date.now(), postId, authorId, text, createdAt: new Date().toISOString() };
}
export function canDeletePost(post: Post, userId: string, role: string): boolean {
  if(post.authorId===userId) return true;
  if(["super","higher","admin","school-owner"].includes(role)) return true;
  return false;
}
export function canLike(post: Post, userId: string): boolean { return !post.likes.includes(userId); }
