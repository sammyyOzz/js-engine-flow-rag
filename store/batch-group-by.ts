import { groupByActionTypes } from 'redux-undo'
import { generateUniqueId } from '../utils/generate-id'

export const batchGroupBy = {
  _group: null as string | null,
  start(group: string = generateUniqueId()) {
    this._group = group
  },
  end() {
    this._group = null
  },
  init(rawActions: any) {
    const defaultGroupBy = groupByActionTypes(rawActions)
    return (action: any, ...rest: any[]) => this._group || defaultGroupBy(action, rest[0], rest[1])
  }
}