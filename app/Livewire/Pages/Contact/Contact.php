<?php

namespace App\Livewire\Pages\Contact;

use Livewire\Component;
use Livewire\Attributes\Title;

use Livewire\Attributes\Validate;
use Illuminate\Support\Facades\Mail;
use App\Http\Requests\Contact\SendMessageRequest;
use App\Mail\Contact\ContactMessage;
use App\Mail\Contact\SendContactMessage;

class Contact extends Component
{
    #[Title("Nous contacter | Organisation de Rapprochement d'Aide Humanitaire - ORRAH")]

    #[Validate]
    // #[Validate('required', 'min:3')]
    public $nom = '';

    // #[Validate('required|email:rfc')]
    public $courrier = '';

    // #[Validate('nullable|string')]
    public $objet = '';

    // #[Validate('required|string|min:3|max:255')]
    public $message = '';
    public $mailData;

    public function rules(): array
    {
        return [
            'nom' => ['required', 'string', 'min:3'],
            'courrier' => ['required', 'email:rfc'],
            'objet' => ['nullable', 'string'],
            'message' => ['required', 'string', 'min:3', 'max:255'],
        ];
    }

    // public function sendMessage(SendMessageRequest $request){
    public function sendMessage(){
        $this->validate();

        // $this->mailData = [
        //     'nom' => $this->nom,
        //     'courrier' => $this->courrier,
        //     'objet' => $this->objet,
        //     'message' => $this->message,
        // ];

        // $request->validated();
        // dd("Abt to be ok");
        // dd($this->nom, $this->courrier);
        // mail
        // $this->reset();
        // Mail::to('taylor@laravel.com')->send(new FeedbackMail($this->message));
        Mail::to('orrahhumanitaire75@gmail.com')->send(new SendContactMessage(
            $this->nom,
            $this->courrier,
            $this->objet,
            $this->message
        ));
    }

    public function render()
    {
        return view('livewire.pages.contact.contact');
    }


}
