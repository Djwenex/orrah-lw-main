<?php

namespace App\Livewire\Pages\DecouvrirOrrah;

use Livewire\Component;
use Livewire\Attributes\Title;

class QuiSommesNous extends Component
{
    #[Title("Qui sommes-nous? | Organisation de Rapprochement d'Aide Humanitaire - ORRAH")]

    public function render()
    {
        return view('livewire.pages.decouvrir-orrah.qui-sommes-nous');
    }
}
