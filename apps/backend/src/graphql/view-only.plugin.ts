import type { ApolloServerPlugin } from '@apollo/server';
import { GraphQLError } from 'graphql';
import type { GraphQLContext } from '@/graphql/context';
import { isViewOnly, VIEW_ONLY_MESSAGE } from '@/middlewares/view-only';

/**
 * GraphQL is mounted beside `/api/v1`, not inside it, so the guard on the v1
 * router never sees it. Every mutation a Viewer sends, or that comes with a
 * "view as" pass, is refused before any resolver runs; queries answer as before.
 */
export function refuseViewOnlyMutations(): ApolloServerPlugin<GraphQLContext> {
  return {
    async requestDidStart() {
      return {
        async didResolveOperation({ operation, contextValue }) {
          if (operation?.operation !== 'mutation') return;
          if (!contextValue.isPass && !isViewOnly(contextValue.userRoles))
            return;
          throw new GraphQLError(VIEW_ONLY_MESSAGE, {
            extensions: { code: 'FORBIDDEN', http: { status: 403 } },
          });
        },
      };
    },
  };
}
