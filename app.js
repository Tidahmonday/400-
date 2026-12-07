// ===================== DATA =====================
const SUBJECTS = [
  { id: 'english', name: 'Use of English', icon: '📖' },
  { id: 'maths', name: 'Mathematics', icon: '📐' },
  { id: 'physics', name: 'Physics', icon: '⚡' },
  { id: 'chemistry', name: 'Chemistry', icon: '🧪' },
  { id: 'biology', name: 'Biology', icon: '🧬' },
  { id: 'agric', name: 'Agricultural Science', icon: '🌱' },
  { id: 'geography', name: 'Geography', icon: '🌍' },
  { id: 'computer', name: 'Computer Studies', icon: '💻' },
  { id: 'furthermaths', name: 'Further Mathematics', icon: '📊' }
];

// Syllabus topics + detailed 400+ content (sample rich content for key subjects)
const SYLLABUS = {
  physics: [
    {
      id: 'p1',
      title: 'Measurements and Units',
      content: `
        <h3>1. Fundamental and Derived Quantities</h3>
        <p>Physics is built on precise measurement. There are seven fundamental quantities in the SI system:</p>
        <ul>
          <li><strong>Length</strong> — metre (m)</li>
          <li><strong>Mass</strong> — kilogram (kg)</li>
          <li><strong>Time</strong> — second (s)</li>
          <li><strong>Electric current</strong> — ampere (A)</li>
          <li><strong>Temperature</strong> — kelvin (K)</li>
          <li><strong>Amount of substance</strong> — mole (mol)</li>
          <li><strong>Luminous intensity</strong> — candela (cd)</li>
        </ul>
        <p>All other quantities (velocity, force, energy, pressure, etc.) are <strong>derived</strong> from these.</p>

        <div class="key-point">
          <strong>400+ Key:</strong> Always express derived units in terms of fundamental units. Example: Force = mass × acceleration → kg·m·s⁻² = Newton (N).
        </div>

        <h3>2. Dimensions and Dimensional Analysis</h3>
        <p>Every physical quantity has dimensions. We use [M], [L], [T] for mass, length and time.</p>
        <ul>
          <li>Velocity → [LT⁻¹]</li>
          <li>Acceleration → [LT⁻²]</li>
          <li>Force → [MLT⁻²]</li>
          <li>Energy/Work → [ML²T⁻²]</li>
          <li>Pressure → [ML⁻¹T⁻²]</li>
        </ul>
        <p>Dimensional analysis is powerful for checking equations and finding relationships between quantities.</p>

        <div class="tip">
          <strong>Exam Tip:</strong> JAMB loves asking you to verify which equation is dimensionally correct or to find the dimensions of a constant in an equation.
        </div>

        <h3>3. Accuracy, Precision & Errors</h3>
        <p><strong>Accuracy</strong> = how close a measurement is to the true value.<br>
        <strong>Precision</strong> = how close repeated measurements are to each other.</p>
        <p>Types of errors: systematic (consistent bias) and random. Percentage error = (error / measured value) × 100%.</p>
      `
    },
    {
      id: 'p2',
      title: 'Scalars and Vectors',
      content: `
        <h3>Scalars vs Vectors</h3>
        <p><strong>Scalar</strong> quantities have magnitude only (mass, time, temperature, energy, speed, distance).<br>
        <strong>Vector</strong> quantities have both magnitude and direction (displacement, velocity, acceleration, force, momentum).</p>

        <div class="key-point">
          <strong>400+ Distinction:</strong> Speed is scalar, velocity is vector. Distance is scalar, displacement is vector. Work is scalar even though force and displacement are vectors (because of the dot product).
        </div>

        <h3>Vector Addition</h3>
        <p>Vectors can be added using the parallelogram law or triangle law. Resolve into components:</p>
        <ul>
          <li>Fx = F cos θ</li>
          <li>Fy = F sin θ</li>
        </ul>
        <p>Resultant magnitude: R = √(Fx² + Fy²)<br>
        Direction: tan⁻¹(Fy/Fx)</p>

        <h3>Unit Vectors & Position Vectors</h3>
        <p>A unit vector has magnitude 1 and shows direction only. Common unit vectors: î, ĵ, k̂ along x, y, z axes.</p>
      `
    },
    {
      id: 'p3',
      title: 'Motion (Kinematics)',
      content
... 
