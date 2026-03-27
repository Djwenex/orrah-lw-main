<?php

namespace App\Http\Requests\Admin\Articles;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Validator;

class ArticlesStoreRequest extends FormRequest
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
            'post_title' => 'required',
            'post_content' => 'required',
            'post_excerpt' => ['nullable', 'string'],
            // 'post_name' => ['required', 'string'],
        //     'rubrique' => 'required',
            'post_cover' => 'image|nullable|max:19999',
            'post_legende' => 'nullable|max:255',
            // 'author' => 'required'

            'post_status' => ['required', 'string'],
            'post_publish_now' => ['required', 'boolean'],

            'post_date_custom' => [
                'nullable',
                'date',
                Rule::requiredIf(!request('post_publish_now')),
            ],
            'categories' => ["array", "required"]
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
