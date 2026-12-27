(function () {
	document.documentElement.classList.add('js');
	var btn = document.querySelector('.menu'), list = document.getElementById('links');
	if (!btn || !list) return;
	function set(open) {
		list.classList.toggle('open', open);
		btn.setAttribute('aria-expanded', String(open));
	}
	btn.addEventListener('click', function () { set(!list.classList.contains('open')); });
	list.addEventListener('click', function (e) { if (e.target.closest('a')) set(false); });
	document.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
})();
