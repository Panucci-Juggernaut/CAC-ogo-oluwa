<?php

use Inertia\Testing\AssertableInertia as Assert;

test('visitors see the homepage at the home address', function () {
    $response = $this->get('/');

    $response->assertOk();
    $response->assertInertia(fn (Assert $page) => $page->component('welcome'));
});

test('link previews describe the church without running JavaScript', function () {
    $response = $this->get(route('home'));

    $response->assertOk();
    $response->assertSee('<meta name="description" content="CAC Ògo Olúwa is a Christ Apostolic Church congregation in Bariga, Lagos.', false);
    $response->assertSee('<meta property="og:title" content="CAC Ògo Olúwa, Bariga, Lagos">', false);
});
