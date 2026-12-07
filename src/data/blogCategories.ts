export const BLOG_CATEGORIES = [
  { slug: 'development', label: '技术探究', description: '分享开发经验，研究一些自己感兴趣的技术和问题' },
  { slug: 'insurance', label: '保险相关', description: '整理保险知识、学习笔记，以及工作过程中的思考' },
  { slug: 'life', label: '人生感悟', description: '记录生活中的经历、兴趣，以及偶尔冒出来的想法' }
] as const;

export type BlogCategory = (typeof BLOG_CATEGORIES)[number]['slug'];

export function getBlogCategory(category?: string) {
  return BLOG_CATEGORIES.find((item) => item.slug === category);
}
