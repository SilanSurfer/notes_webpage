export class MarkdownService {
    public static parseMarkdown(markdown: string): string {
        return marked.parse(markdown);
    }
}