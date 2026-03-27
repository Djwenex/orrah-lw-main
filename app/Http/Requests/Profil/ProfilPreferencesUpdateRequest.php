<?php

namespace App\Http\Requests\Profil;

use Illuminate\Contracts\Validation\Validator;
use Illuminate\Foundation\Http\FormRequest;

class ProfilPreferencesUpdateRequest extends FormRequest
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
            'per_page' => ['required', 'numeric'],
            'timezone' => ['nullable', 'string'],
            // 'user_prenom' => ['required', 'string', 'max:191'],
            // 'email' => ['required', 'email', 'max:255', Rule::unique(User::class)->ignore($this->user()->id)],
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
