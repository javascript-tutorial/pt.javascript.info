describe("getWeekDay", function() {
  it("3 de janeiro de 2014 - sexta-feira", function() {
    assert.equal(getWeekDay(new Date(2014, 0, 3)), 'FR');
  });

  it("4 de janeiro de 2014 - sábado", function() {
    assert.equal(getWeekDay(new Date(2014, 0, 4)), 'SA');
  });

  it("5 de janeiro de 2014 - domingo", function() {
    assert.equal(getWeekDay(new Date(2014, 0, 5)), 'SU');
  });

  it("6 de janeiro de 2014 - segunda-feira", function() {
    assert.equal(getWeekDay(new Date(2014, 0, 6)), 'MO');
  });

  it("7 de janeiro de 2014 - terça-feira", function() {
    assert.equal(getWeekDay(new Date(2014, 0, 7)), 'TU');
  });

  it("8 de janeiro de 2014 - quarta-feira", function() {
    assert.equal(getWeekDay(new Date(2014, 0, 8)), 'WE');
  });

  it("9 de janeiro de 2014 - quinta-feira", function() {
    assert.equal(getWeekDay(new Date(2014, 0, 9)), 'TH');
  });
});
