from datetime import date
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
import json

@csrf_exempt
def validate_task(request):
    data = json.loads(request.body)

    due = date.fromisoformat(data['due_date'])
    current = data['current_status']
    new = data['new_status']
    role = data['role']

    today = date.today()

    if due < today and current != 'DONE':
        current = 'OVERDUE'

    if current == 'OVERDUE':
        if new == 'IN_PROGRESS':
            return JsonResponse({'allowed':False,'reason':'Overdue cannot go back to WIP'})
        if new == 'DONE' and role != 'ADMIN':
            return JsonResponse({'allowed':False,'reason':'Only admin can close overdue'})

    return JsonResponse({'allowed':True})
    