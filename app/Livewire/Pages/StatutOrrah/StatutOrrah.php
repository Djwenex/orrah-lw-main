<?php

namespace App\Livewire\Pages\StatutOrrah;

use Livewire\Component;
use Livewire\Attributes\Title;

class StatutOrrah extends Component
{
    #[Title("Qui sommes-nous? | Organisation de Rapprochement d'Aide Humanitaire - ORRAH")]

    public function render()
    {
        return view('livewire.pages.statut-orrah.statut-orrah');
    }
}
