describe("formatDate", function() {
  it("mostra 1ms atrás como \"agora mesmo\"", function() {
    assert.equal(formatDate(new Date(new Date - 1)), 'agora mesmo');
  });

  it('"30 segundos atrás"', function() {
    assert.equal(formatDate(new Date(new Date - 30 * 1000)), "há 30 seg.");
  });

  it('"5 minutos atrás"', function() {
    assert.equal(formatDate(new Date(new Date - 5 * 60 * 1000)), "há 5 min.");
  });

  it("datas mais antigas como DD.MM.YY HH:mm", function() {
    assert.equal(formatDate(new Date(2014, 2, 1, 11, 22, 33)), "01.03.14 11:22");
  });

});
