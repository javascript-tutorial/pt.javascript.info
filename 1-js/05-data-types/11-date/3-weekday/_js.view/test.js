describe("getLocalDay retorna o dia da semana \"europeu\"", function() {
  it("3 de janeiro de 2014 - sexta-feira", function() {
    assert.equal(getLocalDay(new Date(2014, 0, 3)), 5);
  });

  it("4 de janeiro de 2014 - sábado", function() {
    assert.equal(getLocalDay(new Date(2014, 0, 4)), 6);
  });

  it("5 de janeiro de 2014 - domingo", function() {
    assert.equal(getLocalDay(new Date(2014, 0, 5)), 7);
  });

  it("6 de janeiro de 2014 - segunda-feira", function() {
    assert.equal(getLocalDay(new Date(2014, 0, 6)), 1);
  });

  it("7 de janeiro de 2014 - terça-feira", function() {
    assert.equal(getLocalDay(new Date(2014, 0, 7)), 2);
  });

  it("8 de janeiro de 2014 - quarta-feira", function() {
    assert.equal(getLocalDay(new Date(2014, 0, 8)), 3);
  });

  it("9 de janeiro de 2014 - quinta-feira", function() {
    assert.equal(getLocalDay(new Date(2014, 0, 9)), 4);
  });
});
