// Enlaces viejos de la tienda (bhalleffort.com/#/ropa, etc.) siguen funcionando
(function () { var h = location.hash; if (h && h.length > 2 && /^#\//.test(h)) { if (/^#\/rosas(\/|$)/.test(h)) location.replace('/rosas/'); else location.replace('/tienda.html' + h); } })();
