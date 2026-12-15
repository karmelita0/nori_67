function goal(name) {
    if (typeof window.ym === 'function' && window.counterId) {
        window.ym(window.counterId, 'reachGoal', name);
    }
}
document.querySelector('#cta')?.addEventListener('click', () => {
    goal('cta_click');
    document.querySelector('#details')?.scrollIntoView({behavior: 'smooth'});
});
document.querySelector('#demo')?.addEventListener('submit', event => {
    event.preventDefault();
    goal('form_submit');
    document.querySelector('#result').textContent = 'Тестовая заявка принята. Данные не отправляются на сервер.';
    event.currentTarget.reset();
});
