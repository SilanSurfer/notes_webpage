import { EditorService } from '../services/EditorService';

export class ActionController {
    private editorService: EditorService;

    constructor(editorService: EditorService) {
        this.editorService = editorService;
    }

    public initializeButtons(): void {
        this.attachVerifyButton();
        this.attachSendButton();
    }

    private attachVerifyButton(): void {
        const verifyButton = document.getElementById('btn-verify');
        if (verifyButton) {
            verifyButton.addEventListener('click', () => this.handleVerify());
        }
    }

    private attachSendButton(): void {
        const sendButton = document.getElementById('btn-send');
        if (sendButton) {
            sendButton.addEventListener('click', () => this.handleSend());
        }
    }

    private handleVerify(): void {
        console.log('Verify button clicked');
        console.log('Current content:', this.editorService.getValue());
    }

    private handleSend(): void {
        console.log('Send button clicked');
        console.log('Current content:', this.editorService.getValue());
    }
}