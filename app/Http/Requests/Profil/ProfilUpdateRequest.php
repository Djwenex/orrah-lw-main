<?php

namespace App\Http\Requests\Profil;

use App\Models\Admin\Admin;
use App\Models\Utilisateur\User;
use Illuminate\Contracts\Validation\Validator;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class ProfilUpdateRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array|string>
     */
    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'max:191'],
            // 'user_nom' => ['required', , 'string', 'max:191'],
            // 'user_prenom' => ['required', 'string', 'max:191'],
            'email' => ['required', 'email', 'max:255', Rule::unique(Admin::class)->ignore($this->user('admin')->id)],
        ];
    }

    public function after(): array
    {
        return [
            function (Validator $validator) {
                if ($validator->failed()) {
                    return back()
                        ->withErrors($validator)
                        ->with('error', $validator->errors()->all());
                }
            }
        ];
    }
}
