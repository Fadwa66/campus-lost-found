
class Validator {
  constructor(data) {
    // invokes the setter
    this.data = data;
  }

  // Getter: returns the data that is being checked
  get data() {
    return this._data;
  }

  // Setter: new data replaces the old data and the old errors are cleared
  set data(value) {
    this._data = value || {};
    this._errors = [];
  }

  // Getter: all the error messages found so far
  get errors() {
    return this._errors;
  }

  // Getter: true when no error was found
  get isValid() {
    return this._errors.length === 0;
  }

  // Getter: the first error message, or null when the data is valid
  get firstError() {
    return this._errors.length > 0 ? this._errors[0] : null;
  }

  // A value is blank when it is missing or has only spaces
  isBlank(value) {
    return value === undefined || value === null || String(value).trim() === '';
  }

  // Checks that every field in the list has a value
  checkRequired(fields) {
    fields.forEach((field) => {
      if (this.isBlank(this._data[field.name])) {
        this._errors.push(field.label + ' is required');
      }
    });
  }

  // Registration form: name, email and password
  validateRegister() {
    this._errors = [];
    this.checkRequired([
      { name: 'name', label: 'Name' },
      { name: 'email', label: 'Email' },
      { name: 'password', label: 'Password' }
    ]);
    if (this._errors.length > 0) {
      return;
    }

    if (String(this._data.name).trim().length < 2) {
      this._errors.push('Name must have at least 2 characters');
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(String(this._data.email).trim())) {
      this._errors.push('Email address is not valid');
    }
    if (String(this._data.password).length < 6) {
      this._errors.push('Password must have at least 6 characters');
    }
  }

  // Item form: title, description, location, type, category and date
  validateItem() {
    this._errors = [];
    this.checkRequired([
      { name: 'title', label: 'Title' },
      { name: 'description', label: 'Description' },
      { name: 'location', label: 'Location' }
    ]);
    if (this._data.type !== 'lost' && this._data.type !== 'found') {
      this._errors.push('Type must be lost or found');
    }
    if (this.isBlank(this._data.categoryId)) {
      this._errors.push('Please choose a category');
    }
    if (!this.isBlank(this._data.date) && isNaN(new Date(this._data.date).getTime())) {
      this._errors.push('Date is not valid');
    }
  }
}

export default Validator;
