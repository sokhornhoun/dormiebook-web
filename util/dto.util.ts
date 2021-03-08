import * as _ from 'lodash'

export class DtoUtil {
  /**
   * convert entity to dto class instance
   * @param {{new(entity: E, options: any): T}} model
   * @param {E[] | E} entity
   * @param options
   * @returns {T[] | T}
   */
  public static toDto<T, E>(
    model: new (entity: E, options?: any) => T,
    entity: E,
    options?: any
  ): T

  // eslint-disable-next-line no-dupe-class-members
  public static toDto<T, E>(
    model: new (entity: E, options?: any) => T,
    entity: E[],
    options?: any
  ): T[]

  // eslint-disable-next-line no-dupe-class-members
  public static toDto<T, E>(
    Model: new (entity: E, options?: any) => T,
    entity: E | E[],
    options?: any
  ): T | T[] {
    if (_.isArray(entity)) {
      return entity.map((u) => new Model(u, options))
    }

    return new Model(entity, options)
  }
}
