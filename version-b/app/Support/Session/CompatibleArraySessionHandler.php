<?php

namespace App\Support\Session;

use Illuminate\Support\Carbon;
use Illuminate\Support\Str;
use SessionHandlerInterface;
use SessionIdInterface;
use SessionUpdateTimestampHandlerInterface;

/**
 * Array session handler en memoria compatible con PHP 8.2 – 8.6+ para tests automatizados.
 */
class CompatibleArraySessionHandler implements SessionHandlerInterface, SessionIdInterface, SessionUpdateTimestampHandlerInterface
{
    /** @var array<string, array{data: string, time: int}> */
    protected array $storage = [];

    public function __construct(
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
        if (! isset($this->storage[$id])) {
            return '';
        }

        $session = $this->storage[$id];
        $expiration = Carbon::now()->subMinutes($this->minutes)->getTimestamp();

        if ($session['time'] >= $expiration) {
            return $session['data'];
        }

        return '';
    }

    public function write(string $id, string $data): bool
    {
        $this->storage[$id] = [
            'data' => $data,
            'time' => Carbon::now()->getTimestamp(),
        ];

        return true;
    }

    public function destroy(string $id): bool
    {
        unset($this->storage[$id]);

        return true;
    }

    public function gc(int $max_lifetime): int|false
    {
        $expiration = Carbon::now()->subSeconds($max_lifetime)->getTimestamp();
        $deleted = 0;

        foreach ($this->storage as $id => $session) {
            if ($session['time'] < $expiration) {
                unset($this->storage[$id]);
                $deleted++;
            }
        }

        return $deleted;
    }

    public function create_sid(): string
    {
        return Str::random(40);
    }

    public function validateId(string $id): bool
    {
        return isset($this->storage[$id]);
    }

    public function updateTimestamp(string $id, string $data): bool
    {
        if (! isset($this->storage[$id])) {
            return $this->write($id, $data);
        }

        $this->storage[$id]['time'] = Carbon::now()->getTimestamp();

        return true;
    }
}
