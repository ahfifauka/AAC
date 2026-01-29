<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Str;

class MakePage extends Command
{
  protected $signature = 'make:page {name}';
  protected $description = 'Create React TSX page in resources/js/pages';

  public function handle(): int
  {
    $input = $this->argument('name');

    // format: folder.nama_file
    [$folder, $file] = array_pad(explode('.', $input), 2, null);

    if (!$folder || !$file) {
      $this->error('Gunakan format: folder.nama_file');
      return self::FAILURE;
    }

    $folderPath = resource_path("js/pages/{$folder}");
    $fileName   = Str::studly($file) . '.tsx';
    $filePath   = "{$folderPath}/{$fileName}";

    if (File::exists($filePath)) {
      $this->error('File sudah ada!');
      return self::FAILURE;
    }

    File::ensureDirectoryExists($folderPath);

    File::put($filePath, $this->stub(Str::studly($file)));

    $this->info("✔ Page created: resources/js/pages/{$folder}/{$fileName}");

    return self::SUCCESS;
  }

  protected function stub(string $component): string
  {
    return <<<TSX
import { Head } from '@inertiajs/react'
import AppLayout from '@/layouts/app-layout';

export default function {$component}() {
  return (
    <AppLayout>
      <Head title="{$component}" />
      
    </AppLayout>
  )
}
TSX;
  }
}
