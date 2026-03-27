<?php

namespace App\Mail\Contact;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Address;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class SendContactMessage extends Mailable
{
    use Queueable, SerializesModels;

    public $nom, $courrier, $objet, $message;

    /**
     * Create a new message instance.
     */
    public function __construct($nom, $courrier, $objet, $message)
    {
        $this->nom          = $nom;
        $this->courrier     = $courrier;
        $this->objet        = $objet;
        $this->message      = $message;
    }

    /**
     * Get the message envelope.
     */
    public function envelope(): Envelope
    {
        return new Envelope(
            // subject: 'Send Contact Message',
            from: new Address($this->courrier, $this->nom),
            replyTo: [
                new Address($this->courrier, $this->nom),
            ],
            subject: $this->objet,
        );
    }

    /**
     * Get the message content definition.
     */
    public function content(): Content
    {
        return new Content(
            markdown: 'Email.SendContactMessage',
            with: [
                // 'url' => $this->orderUrl,
                'nom' => $this->nom,
                'courrier' => $this->courrier,
                'objet' => $this->objet,
                'message' => $this->message,
            ],
        );
    }

    /**
     * Get the attachments for the message.
     *
     * @return array<int, \Illuminate\Mail\Mailables\Attachment>
     */
    public function attachments(): array
    {
        return [];
    }
}
