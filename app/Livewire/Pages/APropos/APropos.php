<?php

namespace App\Livewire\Pages\APropos;

use Livewire\Component;
use Livewire\Attributes\Title;

class APropos extends Component
{
    #[Title("A propos | Organisation de Rapprochement d'Aide Humanitaire - ORRAH")]
    public function render()
    {
        return view('livewire.pages.a-propos.a-propos');
    }
}
