document.getElementById('fillForm').addEventListener('click', async () => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  
  chrome.scripting.executeScript({
    target: { tabId: tab.id },
    function: fillFormWithDummyData
  }, (results) => {
    const status = document.getElementById('status');
    if (results && results[0].result) {
      status.className = 'status success';
      status.textContent = `✓ Filled ${results[0].result} fields successfully!`;
    } else {
      status.className = 'status error';
      status.textContent = '✗ No form fields found on this page';
    }
  });
});

document.getElementById('clearForm').addEventListener('click', async () => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  
  chrome.scripting.executeScript({
    target: { tabId: tab.id },
    function: clearAllFields
  }, (results) => {
    const status = document.getElementById('status');
    status.className = 'status success';
    status.textContent = '✓ All fields cleared!';
  });
});

function fillFormWithDummyData() {
  const dummyData = {
    firstNames: ['John', 'Jane', 'Michael', 'Sarah', 'David', 'Emma', 'James', 'Emily', 
                 'Robert', 'Olivia', 'William', 'Ava', 'Richard', 'Sophia', 'Joseph', 
                 'Isabella', 'Thomas', 'Mia', 'Charles', 'Charlotte', 'Daniel', 'Amelia',
                 'Matthew', 'Harper', 'Anthony', 'Evelyn', 'Mark', 'Abigail', 'Donald',
                 'Elizabeth', 'Steven', 'Sofia', 'Andrew', 'Avery', 'Joshua', 'Ella'],
    lastNames: ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller',
                'Davis', 'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez',
                'Wilson', 'Anderson', 'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin',
                'Lee', 'Perez', 'Thompson', 'White', 'Harris', 'Sanchez', 'Clark',
                'Ramirez', 'Lewis', 'Robinson', 'Walker', 'Young', 'Allen', 'King'],
    emails: [
      'john.smith@email.com', 'jane.doe@gmail.com', 'michael.wilson@yahoo.com',
      'sarah.johnson@hotmail.com', 'david.brown@outlook.com', 'emma.davis@test.com',
      'james.miller@example.com', 'emily.garcia@demo.com', 'robert.martinez@mail.com',
      'olivia.rodriguez@inbox.com', 'william.hernandez@sample.com', 'ava.lopez@web.com',
      'richard.gonzalez@mymail.com', 'sophia.wilson@testing.com', 'joseph.anderson@fake.com',
      'isabella.thomas@dummy.com', 'thomas.taylor@temp.com', 'mia.moore@trial.com',
      'charles.jackson@dev.com', 'charlotte.martin@testmail.com', 'testuser@example.org',
      'demo.account@test.net', 'sample.user@mail.io', 'trial.account@inbox.org',
      'test123@domain.com', 'user.test@company.com', 'alpha.beta@service.com',
      'contact@business.com', 'info@website.com', 'admin@portal.com'
    ],
    phones: [
      '5551234567', '5559876543', '5552468135', '5557531596', '5553698521',
      '5558527413', '5554567890', '5556789012', '5553456789', '5557890123',
      '5551112233', '5554445566', '5557778899', '5552223344', '5558889900',
      '5556667788', '5553337799', '5559991122', '5552225566', '5558883344',
      '5551237890', '5554561234', '5557894567', '5552347890', '5556781234',
      '5559014567', '5553457890', '5556784321', '5550123456', '5557896543',
      '5552109876', '5555432109', '5558765432', '5553216549', '5556549873',
      '5559873210', '5552468097', '5555679834', '5558902345', '5553451267'
    ],
    passwords: [
      'Password123', 'Test@1234', 'Demo#2024', 'Sample$99', 'Trial!456',
      'User@Pass1', 'Quick#123', 'Easy$Pass', 'Temp!9876', 'Fast@2024',
      'Simple#12', 'Basic$456', 'Ready!789', 'Start@321', 'Begin#654',
      'Alpha@123', 'Beta$4567', 'Gamma#890', 'Delta!2345', 'Echo@6789',
      'Welcome123', 'Testing456', 'Account789', 'Access2024', 'Login@123'
    ],
    addresses: [
      '123 Main St', '456 Oak Ave', '789 Pine Rd', '321 Elm Street', '654 Maple Drive',
      '987 Cedar Lane', '147 Birch Boulevard', '258 Walnut Way', '369 Spruce Court',
      '741 Ash Avenue', '852 Cherry Street', '963 Willow Road', '159 Hickory Place',
      '357 Magnolia Drive', '486 Poplar Lane', '264 Sycamore Ave', '573 Redwood St',
      '918 Dogwood Circle', '627 Chestnut Drive', '891 Juniper Way', '432 Cypress Ct',
      '765 Laurel Street', '198 Sequoia Avenue', '543 Acacia Road', '876 Beech Lane'
    ],
    cities: [
      'New York', 'Los Angeles', 'Chicago', 'Houston', 'Phoenix', 'Philadelphia',
      'San Antonio', 'San Diego', 'Dallas', 'San Jose', 'Austin', 'Jacksonville',
      'Fort Worth', 'Columbus', 'Charlotte', 'San Francisco', 'Indianapolis',
      'Seattle', 'Denver', 'Boston', 'Nashville', 'Portland', 'Las Vegas',
      'Detroit', 'Memphis', 'Louisville', 'Baltimore', 'Milwaukee', 'Albuquerque',
      'Tucson', 'Fresno', 'Mesa', 'Sacramento', 'Atlanta', 'Kansas City', 'Miami'
    ],
    states: [
      'AL', 'AK', 'AZ', 'AR', 'CA', 'CO', 'CT', 'DE', 'FL', 'GA', 'HI', 'ID',
      'IL', 'IN', 'IA', 'KS', 'KY', 'LA', 'ME', 'MD', 'MA', 'MI', 'MN', 'MS',
      'MO', 'MT', 'NE', 'NV', 'NH', 'NJ', 'NM', 'NY', 'NC', 'ND', 'OH', 'OK',
      'OR', 'PA', 'RI', 'SC', 'SD', 'TN', 'TX', 'UT', 'VT', 'VA', 'WA', 'WV',
      'WI', 'WY'
    ],
    zipcodes: [
      '10001', '90001', '60601', '77001', '85001', '19101', '78201', '92101',
      '75201', '95101', '78701', '32201', '76101', '43201', '28201', '94101',
      '46201', '98101', '80201', '02101', '37201', '97201', '89101', '48201',
      '38101', '40201', '21201', '53201', '87101', '85701', '93701', '85201',
      '95814', '30301', '64101', '33101', '73301', '68101', '29401', '02901'
    ],
    companies: [
      'Acme Corp', 'TechStart Inc', 'Global Solutions', 'Innovation Labs', 
      'Digital Dynamics', 'Smart Systems', 'Future Tech', 'Bright Ideas Co',
      'Prime Industries', 'Summit Enterprises', 'Apex Corporation', 'Vertex Group',
      'Nexus Technologies', 'Fusion Systems', 'Quantum Solutions', 'Titan Industries',
      'Vortex Ventures', 'Pinnacle Partners', 'Horizon Holdings', 'Zenith Corp',
      'Eclipse Enterprises', 'Phoenix Technologies', 'Atlas Solutions', 'Omega Systems',
      'Delta Innovations', 'Sigma Services', 'Mega Solutions', 'Ultra Tech'
    ],
    countries: [
      'United States', 'USA', 'US', 'Canada', 'United Kingdom', 'UK', 'Australia',
      'Germany', 'France', 'Italy', 'Spain', 'Netherlands', 'Sweden', 'Norway',
      'Denmark', 'Finland', 'Belgium', 'Switzerland', 'Austria', 'Poland'
    ],
    websites: [
      'www.example.com', 'www.test-site.com', 'www.demo-page.org', 'www.sample-web.net',
      'www.trial-site.com', 'www.mywebsite.com', 'www.business-page.com',
      'www.company-site.org', 'www.portfolio.net', 'www.blog-site.com'
    ],
    usernames: [
      'user123', 'testuser', 'demo_account', 'sample_user', 'trial_account',
      'john_smith', 'jane_doe', 'mike_wilson', 'sarah_j', 'david_b',
      'admin123', 'poweruser', 'guest_user', 'temp_account', 'new_user',
      'alpha_user', 'beta_tester', 'pro_user', 'member123', 'account_01'
    ],
    jobTitles: [
      'Software Engineer', 'Product Manager', 'Data Analyst', 'Marketing Manager',
      'Sales Representative', 'Business Analyst', 'Project Manager', 'Designer',
      'Developer', 'Consultant', 'Administrator', 'Coordinator', 'Specialist',
      'Director', 'Manager', 'Executive', 'Associate', 'Analyst', 'Engineer',
      'Architect', 'Supervisor', 'Team Lead', 'VP of Operations', 'CEO'
    ],
    descriptions: [
      'This is a sample description for testing purposes.',
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      'A brief description of the item or service being offered.',
      'Detailed information about the product or service.',
      'High-quality solution for your business needs.',
      'Professional services tailored to your requirements.',
      'Innovative approach to solving complex problems.',
      'Reliable and efficient service delivery.',
      'Customer-focused solutions with proven results.',
      'Expert guidance and support for your projects.'
    ]
  };

  const random = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const randomNumber = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
  
  let filledCount = 0;
  let selectedPassword = null; // Store password for confirm password fields

  // Find all input, textarea, and select elements
  const fields = document.querySelectorAll('input, textarea, select');
  
  fields.forEach(field => {
    if (field.type === 'hidden' || field.disabled || field.readOnly) return;
    
    const name = (field.name || field.id || field.placeholder || '').toLowerCase();
    const type = field.type ? field.type.toLowerCase() : '';
    
    // Password fields
    if (type === 'password' || name.includes('password') || name.includes('pwd') || name.includes('pass')) {
      // Check if this is a confirm password field
      if (name.includes('confirm') || name.includes('repeat') || name.includes('retype') || 
          name.includes('verify') || name.includes('again') || name.includes('confirmation')) {
        // Use the same password as the main password field
        if (selectedPassword) {
          field.value = selectedPassword;
        } else {
          // If no password was set yet, set one and store it
          selectedPassword = random(dummyData.passwords);
          field.value = selectedPassword;
        }
      } else {
        // This is a main password field
        if (!selectedPassword) {
          selectedPassword = random(dummyData.passwords);
        }
        field.value = selectedPassword;
      }
      field.dispatchEvent(new Event('input', { bubbles: true }));
      field.dispatchEvent(new Event('change', { bubbles: true }));
      filledCount++;
    }
    // Email fields
    else if (type === 'email' || name.includes('email') || name.includes('e-mail')) {
      field.value = random(dummyData.emails);
      field.dispatchEvent(new Event('input', { bubbles: true }));
      field.dispatchEvent(new Event('change', { bubbles: true }));
      filledCount++;
    }
    // Phone fields
    else if (type === 'tel' || name.includes('phone') || name.includes('tel') || name.includes('mobile')) {
      field.value = random(dummyData.phones);
      field.dispatchEvent(new Event('input', { bubbles: true }));
      field.dispatchEvent(new Event('change', { bubbles: true }));
      filledCount++;
    }
    // Name fields
    else if (name.includes('firstname') || name.includes('first_name') || name.includes('fname')) {
      field.value = random(dummyData.firstNames);
      field.dispatchEvent(new Event('input', { bubbles: true }));
      field.dispatchEvent(new Event('change', { bubbles: true }));
      filledCount++;
    }
    else if (name.includes('lastname') || name.includes('last_name') || name.includes('lname') || name.includes('surname')) {
      field.value = random(dummyData.lastNames);
      field.dispatchEvent(new Event('input', { bubbles: true }));
      field.dispatchEvent(new Event('change', { bubbles: true }));
      filledCount++;
    }
    else if (name.includes('name') && !name.includes('user')) {
      field.value = `${random(dummyData.firstNames)} ${random(dummyData.lastNames)}`;
      field.dispatchEvent(new Event('input', { bubbles: true }));
      field.dispatchEvent(new Event('change', { bubbles: true }));
      filledCount++;
    }
    // Address fields
    else if (name.includes('address') || name.includes('street')) {
      field.value = random(dummyData.addresses);
      field.dispatchEvent(new Event('input', { bubbles: true }));
      field.dispatchEvent(new Event('change', { bubbles: true }));
      filledCount++;
    }
    else if (name.includes('city')) {
      field.value = random(dummyData.cities);
      field.dispatchEvent(new Event('input', { bubbles: true }));
      field.dispatchEvent(new Event('change', { bubbles: true }));
      filledCount++;
    }
    else if (name.includes('state') || name.includes('province')) {
      field.value = random(dummyData.states);
      field.dispatchEvent(new Event('input', { bubbles: true }));
      field.dispatchEvent(new Event('change', { bubbles: true }));
      filledCount++;
    }
    else if (name.includes('zip') || name.includes('postal')) {
      field.value = random(dummyData.zipcodes);
      field.dispatchEvent(new Event('input', { bubbles: true }));
      field.dispatchEvent(new Event('change', { bubbles: true }));
      filledCount++;
    }
    else if (name.includes('country')) {
      field.value = random(dummyData.countries);
      field.dispatchEvent(new Event('input', { bubbles: true }));
      field.dispatchEvent(new Event('change', { bubbles: true }));
      filledCount++;
    }
    else if (name.includes('company') || name.includes('organization')) {
      field.value = random(dummyData.companies);
      field.dispatchEvent(new Event('input', { bubbles: true }));
      field.dispatchEvent(new Event('change', { bubbles: true }));
      filledCount++;
    }
    // Username fields
    else if (name.includes('username') || name.includes('user_name') || name.includes('uname')) {
      field.value = random(dummyData.usernames);
      field.dispatchEvent(new Event('input', { bubbles: true }));
      field.dispatchEvent(new Event('change', { bubbles: true }));
      filledCount++;
    }
    // Website/URL fields
    else if (type === 'url' || name.includes('website') || name.includes('url') || name.includes('site')) {
      field.value = random(dummyData.websites);
      field.dispatchEvent(new Event('input', { bubbles: true }));
      field.dispatchEvent(new Event('change', { bubbles: true }));
      filledCount++;
    }
    // Job title fields
    else if (name.includes('job') || name.includes('title') || name.includes('position') || name.includes('occupation')) {
      field.value = random(dummyData.jobTitles);
      field.dispatchEvent(new Event('input', { bubbles: true }));
      field.dispatchEvent(new Event('change', { bubbles: true }));
      filledCount++;
    }
    // Description fields
    else if (name.includes('description') || name.includes('comment') || name.includes('message') || name.includes('note')) {
      field.value = random(dummyData.descriptions);
      field.dispatchEvent(new Event('input', { bubbles: true }));
      field.dispatchEvent(new Event('change', { bubbles: true }));
      filledCount++;
    }
    // Number fields
    else if (type === 'number' || name.includes('age') || name.includes('quantity')) {
      field.value = randomNumber(1, 100);
      field.dispatchEvent(new Event('input', { bubbles: true }));
      field.dispatchEvent(new Event('change', { bubbles: true }));
      filledCount++;
    }
    // Date fields
    else if (type === 'date') {
      const date = new Date();
      date.setDate(date.getDate() - randomNumber(0, 365));
      field.value = date.toISOString().split('T')[0];
      field.dispatchEvent(new Event('input', { bubbles: true }));
      field.dispatchEvent(new Event('change', { bubbles: true }));
      filledCount++;
    }
    // Checkboxes
    else if (type === 'checkbox') {
      field.checked = Math.random() > 0.5;
      field.dispatchEvent(new Event('change', { bubbles: true }));
      filledCount++;
    }
    // Radio buttons
    else if (type === 'radio') {
      if (Math.random() > 0.5) {
        field.checked = true;
        field.dispatchEvent(new Event('change', { bubbles: true }));
        filledCount++;
      }
    }
    // Select dropdowns
    else if (field.tagName === 'SELECT') {
      const options = field.options;
      if (options.length > 1) {
        field.selectedIndex = randomNumber(1, options.length - 1);
        field.dispatchEvent(new Event('change', { bubbles: true }));
        filledCount++;
      }
    }
    // Textarea
    else if (field.tagName === 'TEXTAREA') {
      field.value = 'This is sample text for testing purposes. Lorem ipsum dolor sit amet, consectetur adipiscing elit.';
      field.dispatchEvent(new Event('input', { bubbles: true }));
      field.dispatchEvent(new Event('change', { bubbles: true }));
      filledCount++;
    }
    // Generic text inputs
    else if (type === 'text' || type === '' || type === 'search') {
      field.value = 'Sample Text';
      field.dispatchEvent(new Event('input', { bubbles: true }));
      field.dispatchEvent(new Event('change', { bubbles: true }));
      filledCount++;
    }
  });

  return filledCount;
}

function clearAllFields() {
  const fields = document.querySelectorAll('input, textarea, select');
  
  fields.forEach(field => {
    if (field.type === 'hidden' || field.disabled || field.readOnly) return;
    
    if (field.type === 'checkbox' || field.type === 'radio') {
      field.checked = false;
    } else if (field.tagName === 'SELECT') {
      field.selectedIndex = 0;
    } else {
      field.value = '';
    }
    
    field.dispatchEvent(new Event('input', { bubbles: true }));
    field.dispatchEvent(new Event('change', { bubbles: true }));
  });
  
  return true;
}