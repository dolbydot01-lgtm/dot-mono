// Questions first used for the 2026-12-09 mock paper.
export const batch20261209 = [
  {
    id: "calc-limit-e-base-002",
    subject: "calculus",
    topic: "幂指函数极限",
    difficulty: "中等偏难",
    type: "choice",
    stem: String.raw`\[
      \lim_{x\to0}\frac{(1+x)^{1/x}-e}{x}
    \]`,
    options: [String.raw`\(-\frac e2\)`, String.raw`\(\frac e2\)`, String.raw`\(-e\)`, String.raw`\(e\)`],
    answerIndex: 0,
    answer: String.raw`\(-\frac e2\)`,
    solution: {
      general: [
        String.raw`<p>展开 \(\ln(1+x)=x-\frac{x^2}{2}+O(x^3)\)，得</p>
        <p>\[
          (1+x)^{1/x}
          =e\left(1-\frac x2+O(x^2)\right).
        \]</p>`,
        String.raw`<p>因此分子为 \(-\frac e2x+O(x^2)\)，除以 \(x\) 后极限为 \(-e/2\)。</p>`
      ],
      quick: String.raw`这是 \(e\) 的一阶修正项，系数由对数展开的 \(x^2\) 项产生。`
    }
  },
  {
    id: "calc-limit-sin-xcos-002",
    subject: "calculus",
    topic: "三阶极限",
    difficulty: "中等",
    type: "choice",
    stem: String.raw`\[
      \lim_{x\to0}\frac{\sin x-x\cos x}{x^3}
    \]`,
    options: [String.raw`\(-\frac13\)`, String.raw`\(0\)`, String.raw`\(\frac13\)`, String.raw`\(\frac12\)`],
    answerIndex: 2,
    answer: String.raw`\(\frac13\)`,
    solution: {
      general: [
        String.raw`<p>\(\sin x=x-\frac{x^3}{6}+O(x^5)\)，
        \(x\cos x=x-\frac{x^3}{2}+O(x^5)\)。</p>`,
        String.raw`<p>相减得 \(\sin x-x\cos x=\frac{x^3}{3}+O(x^5)\)。</p>`,
        String.raw`<p>所以极限为 \(1/3\)。</p>`
      ],
      quick: String.raw`分母是三阶，两项只需展开到 \(x^3\)。`
    }
  },
  {
    id: "calc-derivative-logpower-002",
    subject: "calculus",
    topic: "幂指函数求导",
    difficulty: "基础",
    type: "choice",
    stem: String.raw`<p>设 \(y=x^{\ln x}\ (x>0)\)，则 \(y'=\)</p>`,
    options: [
      String.raw`\(x^{\ln x}\ln x\)`,
      String.raw`\(2x^{\ln x-1}\ln x\)`,
      String.raw`\(x^{\ln x}/x\)`,
      String.raw`\(2x^{\ln x}\ln x\)`
    ],
    answerIndex: 1,
    answer: String.raw`\(2x^{\ln x-1}\ln x\)`,
    solution: {
      general: [
        String.raw`<p>取对数：\(\ln y=(\ln x)^2\)。</p>`,
        String.raw`<p>求导得 \(\frac{y'}y=2\ln x/x\)，因此
        \(y'=2x^{\ln x}\ln x/x\)。</p>`
      ],
      quick: String.raw`\(\ln(x^{\ln x})=(\ln x)^2\)，再乘回 \(y\)。`
    }
  },
  {
    id: "calc-gaussian-first-moment-002",
    subject: "calculus",
    topic: "定积分换元",
    difficulty: "基础",
    type: "choice",
    stem: String.raw`\[
      \int_0^1xe^{-x^2}dx
    \]`,
    options: [
      String.raw`\(\frac{1-e^{-1}}2\)`,
      String.raw`\(1-e^{-1}\)`,
      String.raw`\(\frac11-e\)`,
      String.raw`\(\frac e2\)`
    ],
    answerIndex: 0,
    answer: String.raw`\(\frac{1-e^{-1}}2\)`,
    solution: {
      general: [
        String.raw`<p>令 \(u=x^2\)，则 \(x\,dx=du/2\)。</p>`,
        String.raw`<p>\[
          I=\frac12\int_0^1e^{-u}du
          =\frac{1-e^{-1}}2.
        \]</p>`
      ],
      quick: String.raw`\(-e^{-x^2}/2\) 的导数正是 \(xe^{-x^2}\)。`
    }
  },
  {
    id: "calc-tangent-plane-002",
    subject: "calculus",
    topic: "曲面切平面",
    difficulty: "中等",
    type: "choice",
    stem: String.raw`<p>曲面 \(z=x^2y\) 在点 \((1,2,2)\) 处的切平面方程为</p>`,
    options: [
      String.raw`\(z-2=4(x-1)+(y-2)\)`,
      String.raw`\(z-2=(x-1)+4(y-2)\)`,
      String.raw`\(z-2=2(x-1)+2(y-2)\)`,
      String.raw`\(z=4x+y\)`
    ],
    answerIndex: 0,
    answer: String.raw`\(z-2=4(x-1)+(y-2)\)`,
    solution: {
      general: [
        String.raw`<p>\(f_x=2xy,\ f_y=x^2\)。在 \((1,2)\) 处
        \(f_x=4,\ f_y=1\)。</p>`,
        String.raw`<p>因此切平面为
        \(z-2=4(x-1)+(y-2)\)。</p>`
      ],
      quick: String.raw`切平面公式 \(z-z_0=f_x(x_0,y_0)(x-x_0)+f_y(x_0,y_0)(y-y_0)\)。`
    }
  },
  {
    id: "calc-series-root-test-002",
    subject: "calculus",
    topic: "正项级数",
    difficulty: "基础",
    type: "choice",
    stem: String.raw`<p>级数
      \(\displaystyle\sum_{n=1}^{\infty}\left(\frac n{2n+1}\right)^n\)</p>`,
    options: [
      String.raw`绝对收敛`,
      String.raw`条件收敛`,
      String.raw`发散`,
      String.raw`收敛性无法判定`
    ],
    answerIndex: 0,
    answer: String.raw`绝对收敛`,
    solution: {
      general: [
        String.raw`<p>由根值判别法，
        \[
          \lim_{n\to\infty}\sqrt[n]{\left(\frac n{2n+1}\right)^n}
          =\frac12<1.
        \]</p>`,
        String.raw`<p>所以级数绝对收敛。</p>`
      ],
      quick: String.raw`通项本身是正的，根值极限为 \(1/2\)。`
    }
  },
  {
    id: "linalg-det-three-002",
    subject: "linear-algebra",
    topic: "三阶行列式",
    difficulty: "基础",
    type: "choice",
    stem: String.raw`<p>设
      \[
        A=\begin{pmatrix}1&2&0\\0&1&3\\2&0&1\end{pmatrix},
      \]
      则 \(\det A=\)</p>`,
    options: [String.raw`\(1\)`, String.raw`\(7\)`, String.raw`\(13\)`, String.raw`\(17\)`],
    answerIndex: 2,
    answer: String.raw`\(13\)`,
    solution: {
      general: [
        String.raw`<p>按第一行展开：
        \[
          \det A
          =1\cdot\begin{vmatrix}1&3\\0&1\end{vmatrix}
          -2\cdot\begin{vmatrix}0&3\\2&1\end{vmatrix}.
        \]</p>`,
        String.raw`<p>\(=1-2(-6)=13\)。</p>`
      ],
      quick: String.raw`第二项展开含有零与 \(3\)，只需注意符号。`
    }
  },
  {
    id: "linalg-nullity-002",
    subject: "linear-algebra",
    topic: "齐次线性方程组",
    difficulty: "基础",
    type: "choice",
    stem: String.raw`<p>设 \(A\) 为 \(3\) 阶矩阵且 \(\operatorname{rank}A=2\)，则齐次方程组
      \(Ax=0\) 的解空间维数为</p>`,
    options: [String.raw`\(0\)`, String.raw`\(1\)`, String.raw`\(2\)`, String.raw`\(3\)`],
    answerIndex: 1,
    answer: String.raw`\(1\)`,
    solution: {
      general: [
        String.raw`<p>由秩—零度定理：
        \[
          \dim\ker A=3-\operatorname{rank}A=1.
        \]</p>`
      ],
      quick: String.raw`未知量个数减去矩阵秩。`
    }
  },
  {
    id: "prob-union-independent-002",
    subject: "probability",
    topic: "事件的概率",
    difficulty: "基础",
    type: "choice",
    stem: String.raw`<p>设事件 \(A,B\) 相互独立，\(P(A)=0.4,\ P(B)=0.5\)，则
      \(P(A\cup B)=\)</p>`,
    options: [String.raw`\(0.6\)`, String.raw`\(0.7\)`, String.raw`\(0.8\)`, String.raw`\(0.9\)`],
    answerIndex: 1,
    answer: String.raw`\(0.7\)`,
    solution: {
      general: [
        String.raw`<p>独立性给出
        \(P(A\cap B)=P(A)P(B)=0.2\)。</p>`,
        String.raw`<p>所以
        \(P(A\cup B)=0.4+0.5-0.2=0.7\)。</p>`
      ],
      quick: String.raw`先算交集 \(0.2\)，再用加法公式。`
    }
  },
  {
    id: "prob-normal-tail-002",
    subject: "probability",
    topic: "正态分布",
    difficulty: "基础",
    type: "choice",
    stem: String.raw`<p>设 \(X\sim N(\mu,\sigma^2)\)，则 \(P(X\le\mu-\sigma)=\)</p>`,
    options: [
      String.raw`\(\Phi(1)\)`,
      String.raw`\(1-\Phi(1)\)`,
      String.raw`\(\Phi(1/2)\)`,
      String.raw`\(1-\Phi(1/2)\)`
    ],
    answerIndex: 1,
    answer: String.raw`\(1-\Phi(1)\)`,
    solution: {
      general: [
        String.raw`<p>标准化：
        \[
          P(X\le\mu-\sigma)
          =P\left(\frac{X-\mu}{\sigma}\le-1\right)
          =\Phi(-1).
        \]</p>`,
        String.raw`<p>由 \(\Phi(-1)=1-\Phi(1)\)。</p>`
      ],
      quick: String.raw`\(\mu-\sigma\) 位于均值左侧一个标准差。`
    }
  },

  {
    id: "calc-limit-loglinear-002",
    subject: "calculus",
    topic: "二阶展开",
    difficulty: "中等",
    type: "fill",
    stem: String.raw`\[
      \lim_{x\to0}\frac{\ln(1+x)-x}{x^2}.
    \]`,
    answer: String.raw`\(-\frac12\)`,
    solution: {
      general: [
        String.raw`<p>\(\ln(1+x)=x-\frac{x^2}{2}+o(x^2)\)，故分子为
        \(-x^2/2+o(x^2)\)。</p>`,
        String.raw`<p>极限为 \(-1/2\)。</p>`
      ],
      quick: String.raw`Taylor 展开的第二项直接决定结果。`
    }
  },
  {
    id: "calc-integral-tan-line-002",
    subject: "calculus",
    topic: "三角函数积分",
    difficulty: "基础",
    type: "fill",
    stem: String.raw`\[
      \int_0^{\pi/4}\tan x\,dx.
    \]`,
    answer: String.raw`\(\frac12\ln2\)`,
    solution: {
      general: [
        String.raw`<p>\[
          \int\tan x\,dx=-\ln|\cos x|+C.
        \]</p>`,
        String.raw`<p>代入上下限：
        \(-\ln(\cos\pi/4)+\ln1=\frac12\ln2\)。</p>`
      ],
      quick: String.raw`\(\cos(\pi/4)=1/\sqrt2\)，故结果为 \(\ln\sqrt2\)。`
    }
  },
  {
    id: "calc-coefficient-product-002",
    subject: "calculus",
    topic: "函数幂级数展开",
    difficulty: "中等",
    type: "fill",
    stem: String.raw`<p>\(e^{-x^2}\cos x\) 的 Maclaurin 展开式中，\(x^4\) 的系数为
      \(\underline{\qquad}\)。</p>`,
    answer: String.raw`\(\frac{25}{24}\)`,
    solution: {
      general: [
        String.raw`<p>\[
          e^{-x^2}=1-x^2+\frac{x^4}{2}+O(x^6),
          \qquad
          \cos x=1-\frac{x^2}{2}+\frac{x^4}{24}+O(x^6).
        \]</p>`,
        String.raw`<p>收集 \(x^4\) 项：
        \(\frac12+\frac12+\frac1{24}=\frac{25}{24}\)。</p>`
      ],
      quick: String.raw`只取 \(0+4,2+2,4+0\) 三种组合。`
    }
  },
  {
    id: "calc-linear-ode-003",
    subject: "calculus",
    topic: "一阶线性方程",
    difficulty: "基础",
    type: "fill",
    stem: String.raw`\[
      y'-y=e^{2x},\qquad y(0)=0.
    \]`,
    answer: String.raw`\(y=e^{2x}-e^x\)`,
    solution: {
      general: [
        String.raw`<p>积分因子为 \(e^{-x}\)，故
        \((e^{-x}y)'=e^x\)。</p>`,
        String.raw`<p>积分得 \(e^{-x}y=e^x+C\)，即 \(y=e^{2x}+Ce^x\)。
        由 \(y(0)=0\) 得 \(C=-1\)。</p>`
      ],
      quick: String.raw`也可以先求齐次解 \(Ce^x\)，再设特解 \(Ae^{2x}\)。`
    }
  },
  {
    id: "linalg-adjugate-det-002",
    subject: "linear-algebra",
    topic: "伴随矩阵行列式",
    difficulty: "中等",
    type: "fill",
    stem: String.raw`<p>设 \(A\) 为三阶矩阵，\(\det A=-2\)，则 \(\det(A^*)=\underline{\qquad}\)。</p>`,
    answer: String.raw`\(4\)`,
    solution: {
      general: [
        String.raw`<p>对 \(n\) 阶矩阵有
        \(\det(A^*)=(\det A)^{n-1}\)。</p>`,
        String.raw`<p>这里 \(n=3,\ \det A=-2\)，所以
        \(\det(A^*)=(-2)^2=4\)。</p>`
      ],
      quick: String.raw`三阶伴随矩阵的行列式等于原行列式的平方。`
    }
  },
  {
    id: "prob-uniform-second-moment-002",
    subject: "probability",
    topic: "均匀分布数字特征",
    difficulty: "基础",
    type: "fill",
    stem: String.raw`<p>设 \(X\sim U(0,2)\)，则 \(E(X^2)=\underline{\qquad}\)。</p>`,
    answer: String.raw`\(\frac43\)`,
    solution: {
      general: [
        String.raw`<p>\[
          E(X^2)=\int_0^2x^2\frac12dx
          =\frac12\cdot\frac83=\frac43.
        \]</p>`
      ],
      quick: String.raw`均匀分布 \(U(0,b)\) 的二阶矩为 \(b^2/3\)。`
    }
  },

  {
    id: "calc-solid-volume-002",
    subject: "calculus",
    topic: "旋转体体积",
    difficulty: "中等",
    type: "solution",
    pointsHint: 10,
    stem: String.raw`<p>设平面区域由 \(y=x^2\) 与 \(y=x\) 围成，求该区域绕 \(x\) 轴旋转所得旋转体的体积 \(V\)。</p>`,
    answer: String.raw`\(V=\frac{2\pi}{15}\)`,
    solution: {
      general: [
        String.raw`<p>两曲线交于 \(x=0,1\)。在 \((0,1)\) 上 \(x\ge x^2\)。</p>`,
        String.raw`<p>使用垫片法：
        \[
          V=\pi\int_0^1\left[(x)^2-(x^2)^2\right]dx
          =\pi\int_0^1(x^2-x^4)dx.
        \]</p>`,
        String.raw`<p>因此
        \(V=\pi(\frac13-\frac15)=\frac{2\pi}{15}\)。</p>`
      ],
      quick: String.raw`外半径 \(x\)，内半径 \(x^2\)，直接套垫片公式。`
    }
  },
  {
    id: "calc-log-square-integral-002",
    subject: "calculus",
    topic: "分部积分",
    difficulty: "中等偏难",
    type: "solution",
    pointsHint: 10,
    stem: String.raw`<p>计算
      \[
        I=\int_0^1\frac{\ln(1+x^2)}{x^2}\,dx.
      \]</p>`,
    answer: String.raw`\(\frac{\pi}{2}-\ln2\)`,
    solution: {
      general: [
        String.raw`<p>\(x=0\) 处为可去奇点。令
        \(u=\ln(1+x^2),\ dv=x^{-2}dx\)，则 \(v=-1/x\)。</p>`,
        String.raw`<p>\[
          I=\left[-\frac{\ln(1+x^2)}x\right]_0^1
          +\int_0^1\frac{2}{1+x^2}dx.
        \]</p>`,
        String.raw`<p>边界项为 \(-\ln2\)，积分为 \(\pi/2\)，故
        \(I=\pi/2-\ln2\)。</p>`
      ],
      quick: String.raw`先分部去掉分母的 \(x^2\)，得到标准反正切积分。`
    }
  },
  {
    id: "calc-ode-cos2x-002",
    subject: "calculus",
    topic: "二阶常系数非齐次方程",
    difficulty: "中等",
    type: "solution",
    pointsHint: 10,
    stem: String.raw`<p>求初值问题
      \[
        y''+y=\cos2x,\qquad y(0)=0,\quad y'(0)=1.
      \]</p>`,
    answer: String.raw`\(y=\frac13\cos x+\sin x-\frac13\cos2x\)`,
    solution: {
      general: [
        String.raw`<p>齐次解 \(y_h=C_1\cos x+C_2\sin x\)。</p>`,
        String.raw`<p>设特解 \(y_p=A\cos2x\)，代入得
        \(-4A+A=1\)，所以 \(A=-1/3\)。</p>`,
        String.raw`<p>通解为
        \(y=C_1\cos x+C_2\sin x-\frac13\cos2x\)。</p>`,
        String.raw`<p>由 \(y(0)=0\) 得 \(C_1=1/3\)；由 \(y'(0)=1\) 得 \(C_2=1\)。</p>`
      ],
      quick: String.raw`右端频率不是齐次频率，特解无需乘 \(x\)。`
    }
  },
  {
    id: "calc-rolle-integral-proof-002",
    subject: "calculus",
    topic: "Rolle 定理证明",
    difficulty: "中等偏难",
    type: "solution",
    pointsHint: 10,
    stem: String.raw`<p>设 \(f\) 在 \([0,1]\) 上连续，在 \((0,1)\) 内可导，且
      \(f(0)=0,\ \displaystyle\int_0^1f(x)dx=0\)。证明存在
      \(\xi\in(0,1)\)，使 \(f'(\xi)=0\)。</p>`,
    answer: String.raw`先对变上限积分使用 Rolle，再对 \(f\) 使用 Rolle。`,
    solution: {
      general: [
        String.raw`<p>令 \(F(x)=\int_0^xf(t)dt\)。则 \(F(0)=0\)，且由题设
        \(F(1)=0\)。</p>`,
        String.raw`<p>由 Rolle 定理，存在 \(c\in(0,1)\)，使
        \(F'(c)=f(c)=0\)。</p>`,
        String.raw`<p>现在 \(f(0)=f(c)=0\)。对 \(f\) 在 \([0,c]\) 上再次使用 Rolle 定理，
        存在 \(\xi\in(0,c)\)，使 \(f'(\xi)=0\)。</p>`
      ],
      quick: String.raw`积分条件先转成原函数 \(F\) 的端点相等，之后连续两次使用 Rolle。`
    }
  },
  {
    id: "linalg-parameter-system-002",
    subject: "linear-algebra",
    topic: "含参线性方程组",
    difficulty: "中等",
    type: "solution",
    pointsHint: 15,
    stem: String.raw`<p>讨论线性方程组
      \[
      \begin{cases}
      x+y+z=1,\\
      x+2y+3z=2,\\
      2x+3y+4z=\lambda
      \end{cases}
      \]
      何时有解；有解时求通解。</p>`,
    answer: String.raw`仅当 \(\lambda=3\) 时有解，通解为
      \((x,y,z)=(0,1,0)+t(1,-2,1)\)。`,
    solution: {
      general: [
        String.raw`<p>第三行恰为前两行之和，因此系数矩阵的秩为 \(2\)。增广矩阵有解当且仅当右端也满足
        \(\lambda=1+2=3\)。</p>`,
        String.raw`<p>当 \(\lambda=3\) 时，将第二式减第一式：
        \(y+2z=1\)，即 \(y=1-2z\)。</p>`,
        String.raw`<p>代回第一式：\(x+y+z=1\)，得 \(x=z\)。令 \(z=t\)，则
        \[
          (x,y,z)=(t,1-2t,t)
          =(0,1,0)+t(1,-2,1).
        \]</p>`
      ],
      quick: String.raw`直接观察第三方程左端等于前两方程左端之和，因此右端必须相加为 \(3\)。`
    }
  },
  {
    id: "prob-conditional-uniform-002",
    subject: "probability",
    topic: "条件分布与条件期望",
    difficulty: "中等",
    type: "solution",
    pointsHint: 15,
    stem: String.raw`<p>设 \(X\sim U(0,1)\)，在给定 \(X=x\) 时，
      \(Y\mid X=x\sim U(0,x)\)。求联合概率密度、\(Y\) 的边缘密度以及
      \(E(X\mid Y=y)\)。</p>`,
    answer: String.raw`\(f_{X,Y}(x,y)=\frac1x\ (0&lt;y&lt;x&lt;1)\)，
      \(f_Y(y)=-\ln y\)，\(E(X\mid Y=y)=\frac{1-y}{-\ln y}\)。`,
    solution: {
      general: [
        String.raw`<p>条件密度为 \(f_{Y\mid X}(y\mid x)=1/x\ (0&lt;y&lt;x)\)，
        因此联合密度
        \[
          f_{X,Y}(x,y)=\frac1x,\qquad0&lt;y&lt;x&lt;1.
        \]</p>`,
        String.raw`<p>对 \(x\) 在 \((y,1)\) 上积分：
        \[
          f_Y(y)=\int_y^1\frac1x dx=-\ln y,\qquad0&lt;y&lt;1.
        \]</p>`,
        String.raw`<p>条件密度
        \(f_{X\mid Y}(x\mid y)=\frac1{x(-\ln y)}\)，因此
        \[
          E(X\mid Y=y)
          =\int_y^1x\frac1{x(-\ln y)}dx
          =\frac{1-y}{-\ln y}.
        \]</p>`
      ],
      quick: String.raw`联合密度由“边缘乘条件”得到；条件期望中 \(x\) 与分母的 \(x\) 相消，只剩长度。`
    }
  }
];
