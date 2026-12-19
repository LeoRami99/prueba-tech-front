<?php

namespace App\Support\Session;

use Illuminate\Filesystem\Filesystem;
use Illuminate\Support\Carbon;
use Illuminate\Support\Str;
use SessionHandlerInterface;
use SessionIdInterface;
use SessionUpdateTimestampHandlerInterface;
use Symfony\Component\Finder\Finder;

/**
 * File session handler compatible con PHP 8.2 – 8.6+ (implementa create_sid, validateId y updateTimestamp).
 */
class CompatibleFileSessionHandler implements SessionHandlerInterface, SessionIdInterface, SessionUpdateTimestampHandlerInterface
{
    public function __construct(
        protected Filesystem $files,
        protected string $path,
        protected int $minutes
    ) {}

    public function open(string $path, string $name): bool
    {
        return true;
    }

    public function close(): bool
    {
        return true;
    }

    public function read(string $id): string|false
    {
        $filePath = $this->path.'/'.$id;

        if ($this->files->isFile($filePath) &&
            $this->files->lastModified($filePath) >= Carbon::now()->subMinutes($this->minutes)->getTimestamp()) {
            return $this->files->sharedGet($filePath);
        }

        return '';
    }

    public function write(string $id, string $data): bool
    {
        $this->files->put($this->path.'/'.$id, $data, true);

        return true;
    }

    public function destroy(string $id): bool
    {
        $this->files->delete($this->path.'/'.$id);

        return true;
    }

    public function gc(int $max_lifetime): int|false
    {
        $files = Finder::create()
            ->in($this->path)
            ->files()
            ->ignoreDotFiles(true)
            ->date('<= now - '.$max_lifetime.' seconds');

        $deletedSessions = 0;

        foreach ($files as $file) {
            $this->files->delete($file->getRealPath());
            $deletedSessions++;
        }

        return $deletedSessions;
    }

    public function create_sid(): string
    {
        return Str::random(40);
    }

    public function validateId(string $id): bool
    {
        return $this->files->isFile($this->path.'/'.$id);
    }

    public function updateTimestamp(string $id, string $data): bool
    {
        return @touch($this->path.'/'.$id);
    }
}
