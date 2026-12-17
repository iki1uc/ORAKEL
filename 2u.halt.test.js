// 2u.halt.test.js
// echter Test: fail = HALT

expect(calculate2U(-20, 50).u1).toBe(0);        // unten geklemmt 0
expect(calculate2U(100, 100).wert).toBe(40);    // oben geklemmt 40
expect(calculate2U(100, 100).geklemmt).toBe(true);
expect(calculate2U(50, 50).gleich).toBe(true);  // u1 == u2
