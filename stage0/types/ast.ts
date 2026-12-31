import type { SourceSpan } from './tokens.js';

export interface BaseNode {
  kind: string;
  span: SourceSpan;
}

export interface Program extends BaseNode {
  kind: 'Program';
  body: Statement[];
}

export type Statement =
  | VarDecl
  | FunctionDecl
  | ClassDecl
  | ImportStmt
  | ReturnStmt
  | IfStmt
  | WhileStmt
  | ForInStmt
  | TryStmt
  | ThrowStmt
  | BreakStmt
  | ContinueStmt
  | ExitStmt
  | TodoStmt
  | ResetStmt
  | BlockStmt
  | ExprStmt;

export interface VarDecl extends BaseNode {
  kind: 'VarDecl';
  name: string;
  initializer: Expression | null;
  exported: boolean;
  terminatedWithMiao: boolean;
}

export interface FunctionDecl extends BaseNode {
  kind: 'FunctionDecl';
  name: string;
  params: string[];
  body: BlockStmt;
  isAsync: boolean;
  exported: boolean;
  isPrivate?: boolean;
}

export interface ClassDecl extends BaseNode {
  kind: 'ClassDecl';
  name: string;
  superClass: string | null;
  methods: FunctionDecl[];
  exported: boolean;
}

export interface ImportStmt extends BaseNode {
  kind: 'ImportStmt';
  moduleName: string;
  alias: string | null;
  namedImports: string[] | null; // non-null for 白嫖 模块 的 成员
  terminatedWithMiao: boolean;
}

export interface ReturnStmt extends BaseNode {
  kind: 'ReturnStmt';
  value: Expression | null;
  terminatedWithMiao: boolean;
}

export interface IfStmt extends BaseNode {
  kind: 'IfStmt';
  condition: Expression;
  consequent: BlockStmt;
  alternate: BlockStmt | IfStmt | null;
}

export interface WhileStmt extends BaseNode {
  kind: 'WhileStmt';
  condition: Expression;
  body: BlockStmt;
}

export interface ForInStmt extends BaseNode {
  kind: 'ForInStmt';
  variable: string;
  iterable: Expression;
  body: BlockStmt;
}

export interface TryStmt extends BaseNode {
  kind: 'TryStmt';
  tryBlock: BlockStmt;
  catchParam: string | null;
  catchBlock: BlockStmt | null;
  finallyBlock: BlockStmt | null;
}

export interface ThrowStmt extends BaseNode {
  kind: 'ThrowStmt';
  argument: Expression;
  isPanic: boolean; // true for 彻底怒了, false for 哈气
  terminatedWithMiao: boolean;
}

export interface BreakStmt extends BaseNode {
  kind: 'BreakStmt';
  terminatedWithMiao: boolean;
}

export interface ContinueStmt extends BaseNode {
  kind: 'ContinueStmt';
  terminatedWithMiao: boolean;
}

export interface ExitStmt extends BaseNode {
  kind: 'ExitStmt';
  code: Expression | null;
  terminatedWithMiao: boolean;
}

export interface TodoStmt extends BaseNode {
  kind: 'TodoStmt';
  message: Expression | null;
  terminatedWithMiao: boolean;
}

export interface ResetStmt extends BaseNode {
  kind: 'ResetStmt';
  terminatedWithMiao: boolean;
}

export interface BlockStmt extends BaseNode {
  kind: 'BlockStmt';
  statements: Statement[];
}

export interface ExprStmt extends BaseNode {
  kind: 'ExprStmt';
  expression: Expression;
  terminatedWithMiao: boolean;
}

export type Expression =
  | NumberLiteral
  | StringLiteral
  | BooleanLiteral
  | NullLiteral
  | Identifier
  | ThisExpr
  | SuperExpr
  | ArrayLiteral
  | ObjectLiteral
  | BinaryExpr
  | UnaryExpr
  | AssignExpr
  | CallExpr
  | NewExpr
  | MemberExpr
  | IndexExpr
  | AwaitExpr
  | SpawnExpr
  | ArrowFuncExpr;

export interface NumberLiteral extends BaseNode {
  kind: 'NumberLiteral';
  value: number;
}

export interface StringLiteral extends BaseNode {
  kind: 'StringLiteral';
  value: string;
}

export interface BooleanLiteral extends BaseNode {
  kind: 'BooleanLiteral';
  value: boolean;
}

export interface NullLiteral extends BaseNode {
  kind: 'NullLiteral';
}

export interface Identifier extends BaseNode {
  kind: 'Identifier';
  name: string;
}

export interface ThisExpr extends BaseNode {
  kind: 'ThisExpr';
}

export interface SuperExpr extends BaseNode {
  kind: 'SuperExpr';
}

export interface ArrayLiteral extends BaseNode {
  kind: 'ArrayLiteral';
  elements: Expression[];
}

export interface ObjectProperty {
  key: string;
  value: Expression;
}

export interface ObjectLiteral extends BaseNode {
  kind: 'ObjectLiteral';
  properties: ObjectProperty[];
}

export type BinaryOperator =
  | '+' | '-' | '*' | '/' | '%'
  | '==' | '!=' | '<' | '<=' | '>' | '>=' | 'instanceof'
  | '&&' | '||'
  | '干饭';

export interface BinaryExpr extends BaseNode {
  kind: 'BinaryExpr';
  operator: BinaryOperator;
  left: Expression;
  right: Expression;
}

export type UnaryOperator = '-' | '!' | '反重力' | 'typeof';

export interface UnaryExpr extends BaseNode {
  kind: 'UnaryExpr';
  operator: UnaryOperator;
  operand: Expression;
}

export type AssignOperator = '=' | '+=' | '-=';

export interface AssignExpr extends BaseNode {
  kind: 'AssignExpr';
  operator: AssignOperator;
  target: Identifier | MemberExpr | IndexExpr;
  value: Expression;
}

export interface CallExpr extends BaseNode {
  kind: 'CallExpr';
  callee: Expression;
  args: Expression[];
}

export interface NewExpr extends BaseNode {
  kind: 'NewExpr';
  callee: Expression;
  args: Expression[];
}

export interface MemberExpr extends BaseNode {
  kind: 'MemberExpr';
  object: Expression;
  property: string;
}

export interface IndexExpr extends BaseNode {
  kind: 'IndexExpr';
  object: Expression;
  index: Expression;
}

export interface AwaitExpr extends BaseNode {
  kind: 'AwaitExpr';
  argument: Expression;
}

export interface SpawnExpr extends BaseNode {
  kind: 'SpawnExpr';
  argument: Expression;
}

export interface ArrowFuncExpr extends BaseNode {
  kind: 'ArrowFuncExpr';
  params: string[];
  body: BlockStmt | Expression;
  isAsync: boolean;
}
