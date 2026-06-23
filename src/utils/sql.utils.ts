import validatorJs from 'validator'

namespace SQLUtils {
  // Enum for SQL operators
  export enum Operator {
    EQUAL = '=',
    NOT_EQUAL = '!=',
    GREATER_THAN = '>',
    LESS_THAN = '<',
    GREATER_THAN_OR_EQUAL = '>=',
    LESS_THAN_OR_EQUAL = '<=',
    LIKE = 'ILIKE', // Updated to ILIKE for PostgreSQL
    IN = 'IN',
    NOT_IN = 'NOT IN',
  }

  // Enum for sort direction
  export enum Direction {
    ASC = 'ASC',
    DESC = 'DESC',
  }

  // Types for dynamicQuery parameters
  export type SelectItem = {
    column: string
    alias?: string
    isFunction?: boolean
  }

  export type FromItem = {
    table: string
    alias?: string
  }

  export type WhereItem = {
    column: string
    operator: Operator
    value: any
    alias?: string
  }

  export type JoinItem = {
    type?: 'INNER' | 'LEFT' | 'RIGHT' | 'FULL'
    table: string
    alias?: string
    on: string
  }

  export type OrderByItem = {
    column: string
    direction: Direction
    alias?: string
  }

  export type GroupByItem = {
    column: string
    alias?: string
  }

  const wrapIdentifier = (identifier: string) => {
    // Wrap identifier in quotes if not already wrapped
    return identifier.startsWith('"') && identifier.endsWith('"')
      ? identifier
      : `"${identifier}"`
  }

  const preventSqlInjection = (text: string): string => {
    return validatorJs.escape(text)
  }

  export const formatPrismaToInsertRawSql = (
    insertKeys: any[],
    data: any[],
  ) => {
    if (data.length) {
      const insertValues = []
      data.forEach((item) => {
        const values = []
        insertKeys.forEach((key) => {
          if (typeof item[key] === 'number') {
            values.push(`${item[key]}`)
          } else if (item[key] instanceof Date) {
            values.push(`'${item[key].toISOString()}'`)
          } else if (key === 'updatedAt') {
            values.push(`'${new Date().toISOString()}'`)
          } else if (item[key] === null || item[key] === 'null') {
            values.push('NULL')
          } else if (item[key] === undefined || item[key] === 'undefined') {
            values.push('NULL')
          } else {
            values.push(`'${item[key]}'`)
          }
        })
        const record = `(${values.join(', ')})`
        insertValues.push(record)
      })

      return insertValues
    }
    return []
  }

  // Function to build a dynamic SQL query for SELECT
  // example
  // SQLUtils.dynamicQuery({
  //   table: 'users',
  //   select: [
  //     { column: 'SUM(total_amount)', alias: 'total', isFunction: true },
  //     { column: 'user_id', alias: 'userId' }
  //   ],
  //   where: [
  //     { column: 'age', operator: SQLUtils.Operator.GREATER_THAN, value: 21 },
  //     { column: 'status', operator: SQLUtils.Operator.EQUAL, value: 'active' }
  //   ],
  //   orderBy: [{ column: 'created_at', direction: SQLUtils.Direction.DESC }]
  // });
  // Function to build a dynamic SQL query
  export const dynamicSelectQuery = ({
    from,
    select = [],
    where = [],
    join = [],
    orderBy = [],
    groupBy = [],
  }: {
    from: FromItem
    select?: SelectItem[]
    where?: WhereItem[] | string
    join?: JoinItem[]
    orderBy?: OrderByItem[]
    groupBy?: GroupByItem[]
  }) => {
    let query = 'SELECT '

    // SELECT clause with alias and sanitization, including functions
    // SELECT clause with alias and sanitization, including functions
    if (select.length > 0) {
      query += select
        .map((s) => {
          const column = s.isFunction ? s.column : wrapIdentifier(s.column)

          return `${column}${s.alias ? ` AS ${wrapIdentifier(s.alias)}` : ''}`
        })
        .join(', ')
    } else {
      query += '*' // Default to * if select array is empty
    }

    // FROM clause with sanitization
    query += ` FROM ${wrapIdentifier(from.table)}${
      from.alias ? ` AS ${wrapIdentifier(from.alias)}` : ''
    }`

    // JOIN clause with alias and sanitization
    if (join.length > 0) {
      join.forEach((j) => {
        const joinType = j.type || 'INNER'
        query += ` ${joinType} JOIN ${wrapIdentifier(j.table)}${
          j.alias ? ` AS ${wrapIdentifier(j.alias)}` : ''
        } ON ${j.on}`
      })
    }

    // WHERE clause with alias and sanitization
    if (Array.isArray(where) && where.length > 0) {
      const whereConditions = where.map((condition) => {
        const operator = condition.operator || '='
        const column = condition.alias
          ? `${wrapIdentifier(condition.alias)}.${wrapIdentifier(
              condition.column,
            )}`
          : wrapIdentifier(condition.column)
        return `${column} ${operator} '${condition.value}'`
      })
      query += ` WHERE ${whereConditions.join(' AND ')}`
    } else if (typeof where === 'string') {
      query += ` ${where}`
    }

    // GROUP BY clause with alias and sanitization
    if (groupBy.length > 0) {
      query += ` GROUP BY ${groupBy
        .map(
          (g) =>
            `${g.alias ? `${wrapIdentifier(g.alias)}.` : ''}${wrapIdentifier(
              g.column,
            )}`,
        )
        .join(', ')}`
    }

    // ORDER BY clause with alias and sanitization
    if (orderBy.length > 0) {
      const orderConditions = orderBy.map((order) => {
        const direction = order.direction || 'ASC'
        const column = order.alias
          ? `${wrapIdentifier(order.alias)}.${wrapIdentifier(order.column)}`
          : wrapIdentifier(order.column)
        return `${column} ${direction}`
      })
      query += ` ORDER BY ${orderConditions.join(', ')}`
    }

    return query.trim()
  }
}

export { SQLUtils }
