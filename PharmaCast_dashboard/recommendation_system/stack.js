class ResponseStack {
    constructor() {
      this.stack = [];
    }
  
    push(item) {
      this.stack.push(item);
    }
  
    pop() {
      return this.stack.pop();
    }
  
    peek() {
      return this.stack.length > 0 ? this.stack[this.stack.length - 1] : null;
    }
  
    isEmpty() {
      return this.stack.length === 0;
    }
  }
  
  module.exports = new ResponseStack();
  