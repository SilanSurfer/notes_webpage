import { MarkdownService } from '../services/MarkdownService';

export class PreviewController {
    private previewElement: HTMLDivElement;

    constructor(previewElement: HTMLDivElement) {
        this.previewElement = previewElement;
    }

    public updatePreview(markdown: string): void {
        this.previewElement.innerHTML = MarkdownService.parseMarkdown(markdown);
    }
}