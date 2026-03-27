<?php

namespace App\Http\Requests\Admin\Rubriques;

use Illuminate\Validation\Rule;
use App\Models\Rubrique\Rubrique;
use Illuminate\Validation\Validator;
use Illuminate\Foundation\Http\FormRequest;

class RubriquesUpdateRequest extends FormRequest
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
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'rub_libelle' => [
                'required',
                'string',
                'min:3',
                Rule::unique(Rubrique::class, 'rub_libelle')
                ->ignore(request('id'))
            ],

            'rub_description' => ['nullable', 'string'],
            'rub_status' => ['required', 'boolean'],

            'rub_parente_show' => ['required', 'boolean'],
            'rub_parent_id' => [
                'nullable',
                'integer',
                Rule::requiredIf(request('rub_parente_show')),
            ],

            'rub_home_index' => ['required', 'boolean'],
            'rub_rank' => [
                'nullable',
                'integer',
                Rule::requiredIf(request('rub_home_index')),
            ],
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
